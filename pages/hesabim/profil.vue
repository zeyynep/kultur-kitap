<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: ['auth'] })
usePageSeo({ title: 'Profilim', noindex: true })
const auth = useAuthStore()
const toast = useToast()
const form = reactive({ displayName: auth.user?.displayName ?? '', phone: auth.user?.phone ?? '' })
const { errors, validate, applyServerErrors } = useFormValidation(form, {
  displayName: [rules.required('Ad soyad zorunludur.'), rules.minLength(3)],
  phone: [rules.optionalPhone()]
})
const saving = ref(false)
watch(() => auth.user, (u) => {
  if (u) {
    form.displayName = u.displayName
    form.phone = u.phone
  }
})
async function save() {
  if (!validate()) return
  saving.value = true
  try {
    await auth.updateProfile({ displayName: form.displayName.trim(), phone: form.phone.trim() })
    toast.success('Profil bilgileriniz güncellendi.')
  } catch (e) {
    const err = toApiError(e)
    applyServerErrors(err.fields)
    toast.error(err.message)
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div>
    <h1 class="page-title">Profilim</h1>
    <form class="card-box form-grid pf" novalidate @submit.prevent="save">
      <FormField label="Ad Soyad" for="p-name" :error="errors.displayName" required><BaseInput id="p-name" v-model="form.displayName" autocomplete="name" :invalid="!!errors.displayName" /></FormField>
      <FormField label="E-posta" for="p-email" hint="E-posta adresi değiştirilemez."><BaseInput id="p-email" :model-value="auth.user?.email ?? ''" disabled /></FormField>
      <FormField label="Cep Telefonu" for="p-phone" :error="errors.phone"><BaseInput id="p-phone" v-model="form.phone" type="tel" autocomplete="tel" :invalid="!!errors.phone" /></FormField>
      <FormField label="Üyelik Tarihi" for="p-date"><BaseInput id="p-date" :model-value="auth.user ? formatDateTr(auth.user.createdAt) : ''" disabled /></FormField>
      <div class="full pf__actions">
        <span class="muted">E-posta durumu: <strong>{{ auth.user?.emailVerified ? 'Doğrulandı' : 'Doğrulanmadı' }}</strong></span>
        <BaseButton type="submit" :loading="saving">Kaydet</BaseButton>
      </div>
    </form>
    <div class="card-box pf__pw">
      <h2 class="pf__h">Şifre</h2>
      <p class="muted">Şifrenizi değiştirmek için e-posta adresinize bir sıfırlama bağlantısı gönderebilirsiniz.</p>
      <BaseButton variant="outline" to="/uyelik/sifre" icon="lock">Şifre sıfırlama bağlantısı iste</BaseButton>
    </div>
  </div>
</template>

<style scoped>
.pf__actions { display: flex; justify-content: space-between; align-items: center; }
.pf__pw { margin-top: 20px; }
.pf__h { font-size: 16px; margin-bottom: 6px; }
</style>
