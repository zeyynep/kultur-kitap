/**
 * Basit, tip-güvenli form doğrulama. Kurallar Türkçe hata mesajı döndürür.
 * Örnek: const { errors, validate } = useFormValidation(form, { email: [rules.required(), rules.email()] })
 */
export type Rule<T> = (value: T, all: Record<string, unknown>) => string | true

export const rules = {
  required: (msg = 'Bu alan zorunludur.'): Rule<unknown> => (v) =>
    (typeof v === 'string' ? v.trim().length > 0 : typeof v === 'boolean' ? v : v !== null && v !== undefined) || msg,
  email: (msg = 'Geçerli bir e-posta adresi girin.'): Rule<unknown> => (v) => (typeof v === 'string' && EMAIL_PATTERN.test(v.trim())) || msg,
  minLength: (n: number, msg?: string): Rule<unknown> => (v) => (typeof v === 'string' && v.trim().length >= n) || msg || `En az ${n} karakter girin.`,
  maxLength: (n: number, msg?: string): Rule<unknown> => (v) => (typeof v !== 'string' || v.length <= n) || msg || `En fazla ${n} karakter girebilirsiniz.`,
  phone: (msg = 'Geçerli bir telefon numarası girin (ör. 0555 123 45 67).'): Rule<unknown> => (v) =>
    (typeof v === 'string' && PHONE_PATTERN.test(v.trim())) || msg,
  optionalPhone: (msg = 'Geçerli bir telefon numarası girin.'): Rule<unknown> => (v) =>
    !v || (typeof v === 'string' && PHONE_PATTERN.test(v.trim())) || msg,
  password: (msg = 'Şifre en az 8 karakter olmalı, en az bir harf ve bir rakam içermelidir.'): Rule<unknown> => (v) =>
    (typeof v === 'string' && isStrongPasswordValue(v)) || msg,
  sameAs: (field: string, msg = 'Şifreler eşleşmiyor.'): Rule<unknown> => (v, all) => v === all[field] || msg,
  postalCode: (msg = 'Posta kodu 5 haneli olmalıdır.'): Rule<unknown> => (v) => !v || (typeof v === 'string' && /^\d{5}$/.test(v.trim())) || msg,
  accepted: (msg = 'Devam etmek için onaylamanız gerekir.'): Rule<unknown> => (v) => v === true || msg
}

export function useFormValidation<T extends Record<string, unknown>>(form: T, schema: Partial<Record<keyof T & string, Rule<unknown>[]>>) {
  const errors = reactive<Record<string, string>>({})
  const touched = reactive<Record<string, boolean>>({})

  function validateField(field: keyof T & string): boolean {
    const fieldRules = schema[field] ?? []
    for (const rule of fieldRules) {
      const res = rule(form[field], form)
      if (res !== true) {
        errors[field] = res
        return false
      }
    }
    delete errors[field]
    return true
  }

  function validate(): boolean {
    let okAll = true
    for (const field of Object.keys(schema) as (keyof T & string)[]) {
      touched[field] = true
      if (!validateField(field)) okAll = false
    }
    return okAll
  }

  function touch(field: keyof T & string) {
    touched[field] = true
    validateField(field)
  }

  /** Sunucudan gelen alan hatalarını forma yansıtır */
  function applyServerErrors(fields: Record<string, string>, prefix = '') {
    Object.entries(fields).forEach(([k, v]) => {
      const key = prefix && k.startsWith(prefix) ? k.slice(prefix.length) : k
      errors[key] = v
    })
  }

  function reset() {
    Object.keys(errors).forEach((k) => delete errors[k])
    Object.keys(touched).forEach((k) => delete touched[k])
  }

  const isValid = computed(() => Object.keys(errors).length === 0)

  return { errors, touched, validate, validateField, touch, applyServerErrors, reset, isValid }
}
