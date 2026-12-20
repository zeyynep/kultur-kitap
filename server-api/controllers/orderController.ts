import { timingSafeEqual } from 'node:crypto'
import type { Request, Response } from 'express'
import type { CreateOrderResult } from '../../types'
import { EMAIL_RE, badRequest, bodyObj, notFound, ok, qStr, str } from '../lib/http'
import { getUserStore, orderAccessToken } from '../services/authService'
import { createOrder, parseOrderPayload, sanitizeCartItems, validateCart } from '../services/orderService'

/** POST /api/cart/validate — sepetteki fiyat ve stokları sunucuda doğrular */
export function validate(req: Request, res: Response): void {
  const b = bodyObj(req)
  const items = sanitizeCartItems(b.items)
  const coupon = str(b, 'couponCode', 30) || null
  ok(res, validateCart(items, coupon))
}

/** POST /api/orders — üyeli veya misafir sipariş (ödeme simülasyonu) */
export async function placeOrder(req: Request, res: Response): Promise<void> {
  const payload = parseOrderPayload(req.body)
  if (req.auth && !req.auth.email) throw badRequest('Hesap e-posta adresi bulunamadı.')
  const order = await createOrder(payload, req.auth?.uid ?? null)
  const result: CreateOrderResult = { order, accessToken: orderAccessToken(order.orderNo) }
  ok(res, result, 201)
}

function safeEqual(a: string, b: string): boolean {
  const x = Buffer.from(a)
  const y = Buffer.from(b)
  return x.length === y.length && timingSafeEqual(x, y)
}

/**
 * GET /api/orders/lookup?orderNo=..&token=..  veya  ?orderNo=..&email=..
 * Sipariş onay sayfası ve "Sipariş Takip" için. Sipariş numarası tek başına yetmez; erişim anahtarı veya e-posta gerekir.
 */
export async function lookup(req: Request, res: Response): Promise<void> {
  const orderNo = qStr(req.query.orderNo).toUpperCase()
  const token = qStr(req.query.token)
  const email = qStr(req.query.email).toLowerCase()
  if (!orderNo) throw badRequest('Sipariş numarası zorunludur.', { orderNo: 'Sipariş numarası zorunludur.' })
  if (!token && !EMAIL_RE.test(email)) throw badRequest('Siparişte kullanılan e-posta adresini girin.', { email: 'Geçerli bir e-posta adresi girin.' })
  const order = await (await getUserStore()).getOrderByNo(orderNo)
  const allowed = order && (token ? safeEqual(token, orderAccessToken(order.orderNo)) : order.contact.email === email)
  if (!order || !allowed) throw notFound('Sipariş')
  ok(res, order)
}

/** Form gönderimleri: iletişim, İK başvurusu, bülten */
export async function contact(req: Request, res: Response): Promise<void> {
  const b = bodyObj(req)
  const data = { fullName: str(b, 'fullName', 80), email: str(b, 'email', 120), subject: str(b, 'subject', 120), message: str(b, 'message', 3000) }
  const errors: Record<string, string> = {}
  if (data.fullName.length < 3) errors.fullName = 'Ad soyad zorunludur.'
  if (!EMAIL_RE.test(data.email)) errors.email = 'Geçerli bir e-posta adresi girin.'
  if (!data.subject) errors.subject = 'Konu seçiniz.'
  if (data.message.length < 10) errors.message = 'Mesajınız en az 10 karakter olmalıdır.'
  if (b.kvkk !== true) errors.kvkk = 'Aydınlatma metnini onaylamanız gerekir.'
  if (Object.keys(errors).length) throw badRequest('Formda hatalı alanlar var.', errors)
  await (await getUserStore()).addMessage('contact', data)
  ok(res, { message: 'Mesajınız alındı. En kısa sürede size dönüş yapacağız.' }, 201)
}

export async function jobApplication(req: Request, res: Response): Promise<void> {
  const b = bodyObj(req)
  const data = {
    fullName: str(b, 'fullName', 80),
    email: str(b, 'email', 120),
    phone: str(b, 'phone', 20),
    position: str(b, 'position', 80),
    coverLetter: str(b, 'coverLetter', 4000)
  }
  const errors: Record<string, string> = {}
  if (data.fullName.length < 3) errors.fullName = 'Ad soyad zorunludur.'
  if (!EMAIL_RE.test(data.email)) errors.email = 'Geçerli bir e-posta adresi girin.'
  if (!/^[0-9+()\s-]{10,20}$/.test(data.phone)) errors.phone = 'Geçerli bir telefon numarası girin.'
  if (!data.position) errors.position = 'Başvurduğunuz pozisyonu seçin.'
  if (data.coverLetter.length < 30) errors.coverLetter = 'Ön yazınız en az 30 karakter olmalıdır.'
  if (b.kvkk !== true) errors.kvkk = 'Aydınlatma metnini onaylamanız gerekir.'
  if (Object.keys(errors).length) throw badRequest('Başvuru formunda hatalı alanlar var.', errors)
  await (await getUserStore()).addMessage('job', data)
  ok(res, { message: 'Başvurunuz alındı. Teşekkür ederiz.' }, 201)
}

export async function newsletter(req: Request, res: Response): Promise<void> {
  const b = bodyObj(req)
  const email = str(b, 'email', 120)
  if (!EMAIL_RE.test(email)) throw badRequest('Geçerli bir e-posta adresi girin.', { email: 'Geçerli bir e-posta adresi girin.' })
  if (b.consent !== true) throw badRequest('Açık rıza metnini onaylamanız gerekir.', { consent: 'Açık rıza metnini onaylamanız gerekir.' })
  await (await getUserStore()).addMessage('newsletter', { email })
  ok(res, { message: 'Bülten aboneliğiniz oluşturuldu.' }, 201)
}
