/** Ortak doğrulama desenleri */
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
export const PHONE_PATTERN = /^[0-9+()\s-]{10,20}$/

export function isStrongPasswordValue(pw: string): boolean {
  return pw.length >= 8 && /[A-Za-zÇĞİÖŞÜçğıöşü]/.test(pw) && /\d/.test(pw)
}
