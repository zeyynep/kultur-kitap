import { createHmac, randomBytes, randomUUID, scryptSync, timingSafeEqual } from 'node:crypto'
import type { App } from 'firebase-admin/app'
import type { User } from '../../types'
import { config, firebaseEnabled } from '../config'
import { ApiError } from '../lib/http'
import { readJson, writeJson } from '../lib/jsonStore'
import { FirestoreUserStore, JsonUserStore, type UserStore } from './userStore'

export interface AuthContext {
  uid: string
  email: string
  emailVerified: boolean
  displayName: string
  isAdmin: boolean
}

let firebaseApp: App | null = null
let store: UserStore | null = null

async function getFirebaseApp(): Promise<App> {
  if (firebaseApp) return firebaseApp
  const { initializeApp, cert, getApps } = await import('firebase-admin/app')
  firebaseApp = getApps()[0] ?? initializeApp({
    credential: cert({ projectId: config.firebase.projectId, clientEmail: config.firebase.clientEmail, privateKey: config.firebase.privateKey })
  })
  return firebaseApp
}

export async function getUserStore(): Promise<UserStore> {
  if (store) return store
  if (firebaseEnabled) {
    const { getFirestore } = await import('firebase-admin/firestore')
    store = new FirestoreUserStore(getFirestore(await getFirebaseApp()))
  } else {
    store = new JsonUserStore()
  }
  return store
}

export const authMode = (): 'firebase' | 'demo' => (firebaseEnabled ? 'firebase' : 'demo')

// ---------------------------------------------------------------------------
// Demo kimlik doğrulama (Firebase yapılandırılmadığında)
// ---------------------------------------------------------------------------

interface DemoAccount {
  uid: string
  email: string
  passwordHash: string
  salt: string
  verifyToken: string | null
  resetToken: string | null
  resetExpires: number | null
}

const ACCOUNTS_FILE = 'demo-accounts.json'
const getAccounts = (): DemoAccount[] => readJson<DemoAccount[]>(ACCOUNTS_FILE, [])
const saveAccounts = (a: DemoAccount[]): void => writeJson(ACCOUNTS_FILE, a)

function hashPassword(password: string, salt: string): string {
  return scryptSync(password, salt, 32).toString('hex')
}

function sign(payload: string): string {
  return createHmac('sha256', config.authSecret).update(payload).digest('base64url')
}

export function issueDemoToken(uid: string, ttlSeconds = 60 * 60 * 24 * 7): string {
  const payload = Buffer.from(JSON.stringify({ uid, exp: Math.floor(Date.now() / 1000) + ttlSeconds })).toString('base64url')
  return `demo.${payload}.${sign(payload)}`
}

function verifyDemoToken(token: string): string | null {
  const [prefix, payload, sig] = token.split('.')
  if (prefix !== 'demo' || !payload || !sig) return null
  const expected = sign(payload)
  const a = Buffer.from(sig)
  const b = Buffer.from(expected)
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as { uid?: unknown; exp?: unknown }
    if (typeof data.uid !== 'string' || typeof data.exp !== 'number' || data.exp < Date.now() / 1000) return null
    return data.uid
  } catch {
    return null
  }
}

export const PASSWORD_RULE = 'Şifre en az 8 karakter olmalı, en az bir harf ve bir rakam içermelidir.'
export function isStrongPassword(pw: string): boolean {
  return pw.length >= 8 && /[A-Za-zÇĞİÖŞÜçğıöşü]/.test(pw) && /\d/.test(pw)
}

function ensureDemo(): void {
  if (firebaseEnabled) throw new ApiError(400, 'FIREBASE_MODE', 'Bu işlem Firebase modunda istemci tarafından yapılır.')
}

export async function demoRegister(input: { email: string; password: string; displayName: string; phone: string }): Promise<{ user: User; token: string; verifyLink: string | null }> {
  ensureDemo()
  const email = input.email.toLowerCase()
  const accounts = getAccounts()
  if (accounts.some((a) => a.email === email)) throw new ApiError(409, 'EMAIL_EXISTS', 'Bu e-posta adresiyle kayıtlı bir üyelik zaten var.', { email: 'Bu e-posta adresi kullanımda.' })
  const salt = randomBytes(16).toString('hex')
  const uid = `u_${randomUUID().replace(/-/g, '').slice(0, 20)}`
  const verifyToken = randomBytes(16).toString('hex')
  accounts.push({ uid, email, salt, passwordHash: hashPassword(input.password, salt), verifyToken, resetToken: null, resetExpires: null })
  saveAccounts(accounts)
  const user: User = {
    uid,
    email,
    displayName: input.displayName,
    phone: input.phone,
    role: email === config.demoAdminEmail.toLowerCase() ? 'admin' : 'customer',
    emailVerified: false,
    createdAt: new Date().toISOString()
  }
  await (await getUserStore()).saveUser(user)
  return { user, token: issueDemoToken(uid), verifyLink: config.exposeDemoLinks ? `/uyelik/dogrula?token=${verifyToken}` : null }
}

export async function demoLogin(email: string, password: string): Promise<{ user: User; token: string }> {
  ensureDemo()
  const acc = getAccounts().find((a) => a.email === email.toLowerCase())
  if (!acc || hashPassword(password, acc.salt) !== acc.passwordHash) {
    throw new ApiError(401, 'INVALID_CREDENTIALS', 'E-posta adresi veya şifre hatalı.')
  }
  const user = await (await getUserStore()).getUser(acc.uid)
  if (!user) throw new ApiError(401, 'INVALID_CREDENTIALS', 'Kullanıcı kaydı bulunamadı.')
  return { user, token: issueDemoToken(acc.uid) }
}

export async function demoRequestReset(email: string): Promise<string | null> {
  ensureDemo()
  const accounts = getAccounts()
  const acc = accounts.find((a) => a.email === email.toLowerCase())
  if (!acc) return null
  acc.resetToken = randomBytes(16).toString('hex')
  acc.resetExpires = Date.now() + 30 * 60 * 1000
  saveAccounts(accounts)
  return config.exposeDemoLinks ? `/uyelik/sifre?token=${acc.resetToken}` : null
}

export async function demoConfirmReset(token: string, password: string): Promise<void> {
  ensureDemo()
  const accounts = getAccounts()
  const acc = accounts.find((a) => a.resetToken === token && (a.resetExpires ?? 0) > Date.now())
  if (!acc) throw new ApiError(400, 'INVALID_TOKEN', 'Şifre sıfırlama bağlantısı geçersiz veya süresi dolmuş.')
  acc.salt = randomBytes(16).toString('hex')
  acc.passwordHash = hashPassword(password, acc.salt)
  acc.resetToken = null
  acc.resetExpires = null
  saveAccounts(accounts)
}

export async function demoRequestVerify(uid: string): Promise<string | null> {
  ensureDemo()
  const accounts = getAccounts()
  const acc = accounts.find((a) => a.uid === uid)
  if (!acc) throw new ApiError(404, 'NOT_FOUND', 'Hesap bulunamadı.')
  acc.verifyToken = randomBytes(16).toString('hex')
  saveAccounts(accounts)
  return config.exposeDemoLinks ? `/uyelik/dogrula?token=${acc.verifyToken}` : null
}

export async function demoConfirmVerify(token: string): Promise<void> {
  ensureDemo()
  const accounts = getAccounts()
  const acc = accounts.find((a) => a.verifyToken === token)
  if (!acc) throw new ApiError(400, 'INVALID_TOKEN', 'Doğrulama bağlantısı geçersiz.')
  acc.verifyToken = null
  saveAccounts(accounts)
  const s = await getUserStore()
  const user = await s.getUser(acc.uid)
  if (user) await s.saveUser({ ...user, emailVerified: true })
}

/** Demo modunda yönetici hesabını (yoksa) oluşturur */
export async function seedDemoAdmin(): Promise<void> {
  if (firebaseEnabled) return
  const email = config.demoAdminEmail.toLowerCase()
  if (getAccounts().some((a) => a.email === email)) return
  const { user } = await demoRegister({ email, password: config.demoAdminPassword, displayName: 'Site Yöneticisi', phone: '' })
  await (await getUserStore()).saveUser({ ...user, role: 'admin', emailVerified: true })
}

// ---------------------------------------------------------------------------
// Ortak: Bearer jetonunu doğrula
// ---------------------------------------------------------------------------

export async function verifyBearer(token: string): Promise<AuthContext | null> {
  const s = await getUserStore()
  if (firebaseEnabled) {
    try {
      const { getAuth } = await import('firebase-admin/auth')
      const decoded = await getAuth(await getFirebaseApp()).verifyIdToken(token)
      const email = (decoded.email ?? '').toLowerCase()
      let user = await s.getUser(decoded.uid)
      if (!user) {
        user = {
          uid: decoded.uid,
          email,
          displayName: typeof decoded.name === 'string' ? decoded.name : email.split('@')[0] ?? '',
          phone: '',
          role: config.firebase.adminEmails.includes(email) ? 'admin' : 'customer',
          emailVerified: Boolean(decoded.email_verified),
          createdAt: new Date().toISOString()
        }
        await s.saveUser(user)
      } else if (user.emailVerified !== Boolean(decoded.email_verified)) {
        user = { ...user, emailVerified: Boolean(decoded.email_verified) }
        await s.saveUser(user)
      }
      const isAdmin = decoded.admin === true || user.role === 'admin' || config.firebase.adminEmails.includes(email)
      return { uid: decoded.uid, email, emailVerified: Boolean(decoded.email_verified), displayName: user.displayName, isAdmin }
    } catch {
      return null
    }
  }
  const uid = verifyDemoToken(token)
  if (!uid) return null
  const user = await s.getUser(uid)
  if (!user) return null
  return { uid, email: user.email, emailVerified: user.emailVerified, displayName: user.displayName, isAdmin: user.role === 'admin' }
}

/** Misafir siparişlerini sorgulamak için imzalı erişim anahtarı */
export function orderAccessToken(orderNo: string): string {
  return sign(`order:${orderNo}`).slice(0, 32)
}
