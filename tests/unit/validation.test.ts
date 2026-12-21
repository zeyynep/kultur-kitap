import { describe, expect, it } from 'vitest'
import { EMAIL_PATTERN, PHONE_PATTERN, isStrongPasswordValue } from '../../utils/validation'

describe('doğrulama desenleri', () => {
  it('e-posta', () => {
    expect(EMAIL_PATTERN.test('ali@ornek.com')).toBe(true)
    expect(EMAIL_PATTERN.test('ali@ornek')).toBe(false)
  })
  it('telefon', () => {
    expect(PHONE_PATTERN.test('0555 123 45 67')).toBe(true)
    expect(PHONE_PATTERN.test('123')).toBe(false)
  })
  it('şifre gücü', () => {
    expect(isStrongPasswordValue('Sifre1234')).toBe(true)
    expect(isStrongPasswordValue('sadeceharf')).toBe(false)
    expect(isStrongPasswordValue('1234567')).toBe(false)
  })
})
