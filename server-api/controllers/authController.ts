import type { Request, Response } from 'express'
import type { AppConfigInfo } from '../../types'
import { CARRIERS, FREE_SHIPPING_THRESHOLD } from '../../utils/money'
import { EMAIL_RE, badRequest, bodyObj, ok, str } from '../lib/http'
import { authOf } from '../middleware/auth'
import {
  PASSWORD_RULE, authMode, demoConfirmReset, demoConfirmVerify, demoLogin, demoRegister, demoRequestReset, demoRequestVerify,
  getUserStore, isStrongPassword
} from '../services/authService'

/** GET /api/config — istemcinin hangi kimlik doğrulama modunu kullanacağını bildirir */
export async function appConfig(_req: Request, res: Response): Promise<void> {
  const store = await getUserStore()
  const info: AppConfigInfo = {
    authMode: authMode(),
    dataBackend: store.backend,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    carriers: CARRIERS.map((c) => ({ id: c.id, name: c.name, fee: c.fee }))
  }
  ok(res, info)
}

export async function register(req: Request, res: Response): Promise<void> {
  const b = bodyObj(req)
  const email = str(b, 'email', 120).toLowerCase()
  const password = typeof b.password === 'string' ? b.password : ''
  const displayName = str(b, 'displayName', 80)
  const phone = str(b, 'phone', 20)
  const errors: Record<string, string> = {}
  if (displayName.length < 3) errors.displayName = 'Ad soyad en az 3 karakter olmalıdır.'
  if (!EMAIL_RE.test(email)) errors.email = 'Geçerli bir e-posta adresi girin.'
  if (!isStrongPassword(password)) errors.password = PASSWORD_RULE
  if (phone && !/^[0-9+()\s-]{10,20}$/.test(phone)) errors.phone = 'Geçerli bir telefon numarası girin.'
  if (b.kvkk !== true) errors.kvkk = 'Aydınlatma metnini onaylamanız gerekir.'
  if (Object.keys(errors).length) throw badRequest('Kayıt formunda hatalı alanlar var.', errors)
  const result = await demoRegister({ email, password, displayName, phone })
  ok(res, result, 201)
}

export async function login(req: Request, res: Response): Promise<void> {
  const b = bodyObj(req)
  const email = str(b, 'email', 120)
  const password = typeof b.password === 'string' ? b.password : ''
  if (!EMAIL_RE.test(email) || !password) throw badRequest('E-posta ve şifre zorunludur.')
  ok(res, await demoLogin(email, password))
}

export async function requestPasswordReset(req: Request, res: Response): Promise<void> {
  const email = str(bodyObj(req), 'email', 120)
  if (!EMAIL_RE.test(email)) throw badRequest('Geçerli bir e-posta adresi girin.', { email: 'Geçerli bir e-posta adresi girin.' })
  const link = await demoRequestReset(email)
  // Hesap olup olmadığını sızdırmamak için her durumda aynı mesaj döner
  ok(res, { message: 'E-posta adresiniz kayıtlıysa şifre sıfırlama bağlantısı gönderildi.', demoLink: link })
}

export async function confirmPasswordReset(req: Request, res: Response): Promise<void> {
  const b = bodyObj(req)
  const token = str(b, 'token', 100)
  const password = typeof b.password === 'string' ? b.password : ''
  if (!isStrongPassword(password)) throw badRequest(PASSWORD_RULE, { password: PASSWORD_RULE })
  await demoConfirmReset(token, password)
  ok(res, { message: 'Şifreniz güncellendi. Yeni şifrenizle giriş yapabilirsiniz.' })
}

export async function requestVerifyEmail(req: Request, res: Response): Promise<void> {
  const link = await demoRequestVerify(authOf(req).uid)
  ok(res, { message: 'Doğrulama bağlantısı e-posta adresinize gönderildi.', demoLink: link })
}

export async function confirmVerifyEmail(req: Request, res: Response): Promise<void> {
  await demoConfirmVerify(str(bodyObj(req), 'token', 100))
  ok(res, { message: 'E-posta adresiniz doğrulandı.' })
}

/** GET /api/auth/me — oturumdaki kullanıcının profili (iki modda da çalışır) */
export async function me(req: Request, res: Response): Promise<void> {
  const auth = authOf(req)
  const user = await (await getUserStore()).getUser(auth.uid)
  ok(res, user ? { ...user, role: auth.isAdmin ? 'admin' : user.role, emailVerified: auth.emailVerified || user.emailVerified } : null)
}
