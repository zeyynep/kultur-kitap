import { defineStore } from 'pinia'
import type { Auth as FirebaseAuth } from 'firebase/auth'
import type { AppConfigInfo, User } from '~/types'

const TOKEN_KEY = 'kk_demo_token'

interface DemoAuthResult {
  user: User
  token: string
  verifyLink?: string | null
}

let firebaseAuth: FirebaseAuth | null = null
let initPromise: Promise<void> | null = null

function firebaseErrorMessage(code: string): string {
  const map: Record<string, string> = {
    'auth/invalid-credential': 'E-posta adresi veya şifre hatalı.',
    'auth/wrong-password': 'E-posta adresi veya şifre hatalı.',
    'auth/user-not-found': 'E-posta adresi veya şifre hatalı.',
    'auth/email-already-in-use': 'Bu e-posta adresiyle kayıtlı bir üyelik zaten var.',
    'auth/weak-password': 'Şifre çok zayıf. En az 8 karakter, harf ve rakam kullanın.',
    'auth/invalid-email': 'Geçerli bir e-posta adresi girin.',
    'auth/too-many-requests': 'Çok fazla deneme yapıldı. Lütfen bir süre sonra tekrar deneyin.',
    'auth/network-request-failed': 'Firebase sunucularına ulaşılamadı. Bağlantınızı kontrol edin.',
    'auth/expired-action-code': 'Bağlantının süresi dolmuş.',
    'auth/invalid-action-code': 'Bağlantı geçersiz.'
  }
  return map[code] ?? 'Kimlik doğrulama sırasında bir hata oluştu.'
}

function wrapFirebase(e: unknown): ApiClientError {
  const code = (e as { code?: string })?.code ?? ''
  return new ApiClientError(firebaseErrorMessage(code), 400, code || 'FIREBASE')
}

/**
 * Üyelik durumu. İki mod desteklenir:
 *  - firebase: Firebase Authentication (istemci SDK) + Express API'de ID token doğrulaması
 *  - demo: Firebase yapılandırılmadığında Express API'nin yerel kimlik doğrulaması
 */
export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as User | null,
    ready: false,
    mode: 'demo' as 'firebase' | 'demo',
    configError: '' as string,
    appConfig: null as AppConfigInfo | null,
    demoToken: null as string | null
  }),
  getters: {
    isLoggedIn: (s) => Boolean(s.user),
    isAdmin: (s) => s.user?.role === 'admin',
    displayName: (s) => s.user?.displayName || s.user?.email || ''
  },
  actions: {
    init(): Promise<void> {
      if (!import.meta.client) return Promise.resolve()
      if (!initPromise) initPromise = this.doInit()
      return initPromise
    },

    async doInit() {
      const fb = useRuntimeConfig().public.firebase
      const clientHasFirebase = Boolean(fb.apiKey && fb.projectId && fb.appId)
      try {
        this.appConfig = await apiFetch<AppConfigInfo>('/api/config', { auth: false })
      } catch {
        this.configError = 'API sunucusuna ulaşılamadı. Üyelik, sepet senkronizasyonu ve sipariş işlemleri şu anda kullanılamıyor.'
        this.ready = true
        return
      }
      const serverMode = this.appConfig.authMode
      if (clientHasFirebase && serverMode === 'firebase') {
        this.mode = 'firebase'
        try {
          const { initializeApp, getApps } = await import('firebase/app')
          const { getAuth, onAuthStateChanged } = await import('firebase/auth')
          const app = getApps()[0] ?? initializeApp({ ...fb })
          firebaseAuth = getAuth(app)
          await new Promise<void>((resolve) => {
            let first = true
            onAuthStateChanged(firebaseAuth!, async (u) => {
              if (u) await this.loadProfile()
              else this.user = null
              if (first) {
                first = false
                resolve()
              }
            })
          })
        } catch {
          this.configError = 'Firebase bağlantısı kurulamadı. Lütfen Firebase yapılandırmanızı (.env) kontrol edin.'
        }
      } else {
        this.mode = 'demo'
        if (clientHasFirebase !== (serverMode === 'firebase')) {
          this.configError = clientHasFirebase
            ? 'Firebase istemci ayarları bulundu ancak API sunucusunda Firebase Admin yapılandırılmamış. Uygulama yerel demo modunda çalışıyor.'
            : 'API sunucusu Firebase modunda ancak istemci Firebase ayarları (.env NUXT_PUBLIC_FIREBASE_*) eksik. Giriş yapılamaz.'
        }
        this.demoToken = localStorage.getItem(TOKEN_KEY)
        if (this.demoToken && serverMode === 'demo') await this.loadProfile()
      }
      this.ready = true
    },

    async getToken(): Promise<string | null> {
      if (this.mode === 'firebase') return firebaseAuth?.currentUser ? firebaseAuth.currentUser.getIdToken() : null
      return this.demoToken
    },

    async loadProfile() {
      try {
        this.user = await apiFetch<User | null>('/api/auth/me')
      } catch (e) {
        if (toApiError(e).status === 401) this.clearDemo()
        this.user = null
      }
    },

    clearDemo() {
      this.demoToken = null
      if (import.meta.client) localStorage.removeItem(TOKEN_KEY)
    },

    setDemoSession(r: DemoAuthResult) {
      this.demoToken = r.token
      localStorage.setItem(TOKEN_KEY, r.token)
      this.user = r.user
    },

    async afterLogin() {
      await Promise.all([useCartStore().mergeAfterLogin(), useReadingListStore().load()])
    },

    async login(email: string, password: string, remember = true) {
      await this.init()
      if (this.mode === 'firebase' && firebaseAuth) {
        const { signInWithEmailAndPassword, setPersistence, browserLocalPersistence, browserSessionPersistence } = await import('firebase/auth')
        try {
          await setPersistence(firebaseAuth, remember ? browserLocalPersistence : browserSessionPersistence)
          await signInWithEmailAndPassword(firebaseAuth, email, password)
        } catch (e) {
          throw wrapFirebase(e)
        }
        await this.loadProfile()
      } else {
        const r = await apiFetch<DemoAuthResult>('/api/auth/login', { method: 'POST', body: { email, password }, auth: false })
        this.setDemoSession(r)
      }
      await this.afterLogin()
    },

    /** Kayıt; demo modunda doğrulama bağlantısı döner (gerçek e-posta gönderilemediği için) */
    async register(input: { displayName: string; email: string; password: string; phone: string; kvkk: boolean }): Promise<string | null> {
      await this.init()
      if (this.mode === 'firebase' && firebaseAuth) {
        const { createUserWithEmailAndPassword, updateProfile, sendEmailVerification } = await import('firebase/auth')
        try {
          const cred = await createUserWithEmailAndPassword(firebaseAuth, input.email, input.password)
          await updateProfile(cred.user, { displayName: input.displayName })
          await sendEmailVerification(cred.user)
        } catch (e) {
          throw wrapFirebase(e)
        }
        await this.loadProfile()
        if (input.phone && this.user) {
          this.user = await apiFetch<User>('/api/me/profile', { method: 'PUT', body: { displayName: input.displayName, phone: input.phone } })
        }
        await this.afterLogin()
        return null
      }
      const r = await apiFetch<DemoAuthResult>('/api/auth/register', { method: 'POST', body: input, auth: false })
      this.setDemoSession(r)
      await this.afterLogin()
      return r.verifyLink ?? null
    },

    async logout() {
      if (this.mode === 'firebase' && firebaseAuth) {
        const { signOut } = await import('firebase/auth')
        await signOut(firebaseAuth)
      }
      this.clearDemo()
      this.user = null
      useCartStore().resetAfterLogout()
      useReadingListStore().reset()
    },

    async requestPasswordReset(email: string): Promise<string | null> {
      await this.init()
      if (this.mode === 'firebase' && firebaseAuth) {
        const { sendPasswordResetEmail } = await import('firebase/auth')
        try {
          await sendPasswordResetEmail(firebaseAuth, email)
        } catch (e) {
          const err = wrapFirebase(e)
          // Hesap yoksa da aynı mesajı göster (hesap varlığını sızdırma)
          if (err.code !== 'auth/user-not-found') throw err
        }
        return null
      }
      const r = await apiFetch<{ message: string; demoLink: string | null }>('/api/auth/password-reset/request', { method: 'POST', body: { email }, auth: false })
      return r.demoLink
    },

    async confirmPasswordReset(token: string, password: string) {
      if (this.mode === 'firebase' && firebaseAuth) {
        const { confirmPasswordReset } = await import('firebase/auth')
        try {
          await confirmPasswordReset(firebaseAuth, token, password)
        } catch (e) {
          throw wrapFirebase(e)
        }
        return
      }
      await apiFetch('/api/auth/password-reset/confirm', { method: 'POST', body: { token, password }, auth: false })
    },

    async sendVerification(): Promise<string | null> {
      if (this.mode === 'firebase' && firebaseAuth?.currentUser) {
        const { sendEmailVerification } = await import('firebase/auth')
        try {
          await sendEmailVerification(firebaseAuth.currentUser)
        } catch (e) {
          throw wrapFirebase(e)
        }
        return null
      }
      const r = await apiFetch<{ demoLink: string | null }>('/api/auth/verify-email/request', { method: 'POST' })
      return r.demoLink
    },

    async confirmVerification(token: string) {
      if (this.mode === 'firebase' && firebaseAuth) {
        const { applyActionCode } = await import('firebase/auth')
        try {
          await applyActionCode(firebaseAuth, token)
          await firebaseAuth.currentUser?.reload()
          await firebaseAuth.currentUser?.getIdToken(true)
        } catch (e) {
          throw wrapFirebase(e)
        }
      } else {
        await apiFetch('/api/auth/verify-email/confirm', { method: 'POST', body: { token }, auth: false })
      }
      if (this.user) await this.loadProfile()
    },

    async updateProfile(data: { displayName: string; phone: string }) {
      this.user = await apiFetch<User>('/api/me/profile', { method: 'PUT', body: data })
      if (this.mode === 'firebase' && firebaseAuth?.currentUser) {
        const { updateProfile } = await import('firebase/auth')
        await updateProfile(firebaseAuth.currentUser, { displayName: data.displayName }).catch(() => undefined)
      }
    }
  }
})
