<script setup lang="ts">
/** Sipariş Takip (referans footer: Üyelik İşlemleri > Sipariş Takip) — sipariş no + e-posta ile sorgu */
import type { Order } from '~/types'

usePageSeo({ title: 'Sipariş Takip', description: 'Sipariş numaranız ve e-posta adresinizle siparişinizi sorgulayın.' })
const route = useRoute()
const form = reactive({ orderNo: typeof route.query.no === 'string' ? route.query.no : '', email: '' })
const { errors, validate } = useFormValidation(form, {
  orderNo: [rules.required('Sipariş numarası zorunludur.'), rules.minLength(6, 'Geçerli bir sipariş numarası girin.')],
  email: [rules.required('E-posta zorunludur.'), rules.email()]
})
const order = ref<Order | null>(null)
const loading = ref(false)
const error = ref('')
async function submit() {
  error.value = ''
  order.value = null
  if (!validate()) return
  loading.value = true
  try {
    order.value = await apiFetch<Order>('/api/orders/lookup', { query: { orderNo: form.orderNo.trim(), email: form.email.trim() }, auth: false })
  } catch (e) {
    const err = toApiError(e)
    error.value = err.status === 404 ? 'Bu bilgilere ait sipariş bulunamadı. Sipariş numaranızı ve e-posta adresinizi kontrol edin.' : err.message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="container st">
    <Breadcrumb :items="[{ label: 'Sipariş Takip' }]" />
    <h1 class="page-title">Sipariş Takip</h1>
    <form class="st__form card-box" novalidate @submit.prevent="submit">
      <FormField label="Sipariş Numarası" for="st-no" :error="errors.orderNo" required><BaseInput id="st-no" v-model="form.orderNo" placeholder="KK..." :invalid="!!errors.orderNo" /></FormField>
      <FormField label="E-posta" for="st-email" :error="errors.email" required><BaseInput id="st-email" v-model="form.email" type="email" autocomplete="email" :invalid="!!errors.email" /></FormField>
      <BaseButton type="submit" :loading="loading" icon="search">Sorgula</BaseButton>
    </form>
    <p v-if="error" class="notice notice--error" role="alert">{{ error }}</p>
    <OrderDetail v-if="order" :order="order" class="st__result" />
  </div>
</template>

<style scoped>
.st__form { display: grid; grid-template-columns: 1fr 1fr auto; gap: 14px; align-items: end; margin-bottom: 20px; }
.st__result { margin-top: 20px; }
@media (max-width: 760px) { .st__form { grid-template-columns: 1fr; } }
</style>
