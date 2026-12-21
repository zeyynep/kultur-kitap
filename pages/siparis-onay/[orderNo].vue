<script setup lang="ts">
/** Sipariş onayı (CSR) — sipariş numarası + erişim anahtarı ile sunucudan doğrulanarak yüklenir */
import type { Order } from '~/types'

definePageMeta({ layout: 'checkout' })
usePageSeo({ title: 'Siparişiniz Alındı', noindex: true })
const route = useRoute()
const orderNo = String(route.params.orderNo)
const token = typeof route.query.t === 'string' ? route.query.t : ''
const order = ref<Order | null>(null)
const error = ref<unknown>(null)
const loading = ref(true)
const auth = useAuthStore()

async function load() {
  loading.value = true
  error.value = null
  try {
    order.value = await apiFetch<Order>('/api/orders/lookup', { query: { orderNo, token }, auth: false })
  } catch (e) {
    error.value = toApiError(e)
  } finally {
    loading.value = false
  }
}
onMounted(load)
</script>

<template>
  <div class="so">
    <DataState :loading="loading" :error="error" @retry="load">
      <template v-if="order">
        <div class="so__hero">
          <span class="so__icon"><BaseIcon name="check" :size="38" /></span>
          <h1 class="page-title">Siparişiniz alındı, teşekkür ederiz!</h1>
          <p>Sipariş numaranız <strong>{{ order.orderNo }}</strong>. Sipariş özeti <strong>{{ order.contact.email }}</strong> adresine gönderilecektir (eğitim projesi: e-posta gönderimi simüle edilir).</p>
          <p class="notice notice--warning so__sim"><BaseIcon name="info" :size="18" /> Ödeme simülasyonu: Bu siparişte gerçek bir ödeme alınmamıştır.</p>
          <div v-if="order.paymentMethod === 'havale'" class="so__bank">
            <h2>Havale / EFT Bilgileri (örnek)</h2>
            <p>Banka: Örnek Bankası · Alıcı: Kültür Kitap Yayınları (örnek)<br>IBAN: TR00 0000 0000 0000 0000 0000 00<br>Açıklama: {{ order.orderNo }} · Tutar: {{ formatPrice(order.total) }} TL</p>
          </div>
        </div>
        <OrderDetail :order="order" />
        <div class="so__actions">
          <BaseButton to="/">Alışverişe Devam Et</BaseButton>
          <BaseButton v-if="auth.isLoggedIn" variant="outline" :to="`/hesabim/siparisler/${order.id}`">Siparişlerim</BaseButton>
          <BaseButton v-else variant="outline" :to="`/siparis-takip?no=${order.orderNo}`">Sipariş Takip</BaseButton>
        </div>
      </template>
    </DataState>
  </div>
</template>

<style scoped>
.so__hero { text-align: center; max-width: 760px; margin: 10px auto 30px; }
.so__icon { display: inline-grid; place-items: center; width: 72px; height: 72px; border-radius: 50%; background: #2f7d43; color: #fff; margin-bottom: 10px; }
.so__sim { justify-content: center; }
.so__bank { margin-top: 16px; border: 1px dashed var(--navy-700); border-radius: 8px; padding: 14px; text-align: left; }
.so__bank h2 { font-size: 15px; color: var(--navy-700); margin-bottom: 6px; }
.so__actions { display: flex; justify-content: center; gap: 12px; margin-top: 30px; }
</style>
