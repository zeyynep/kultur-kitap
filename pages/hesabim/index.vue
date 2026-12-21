<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: ['auth'] })
usePageSeo({ title: 'Hesabım', noindex: true })
const auth = useAuthStore()
const cart = useCartStore()
const reading = useReadingListStore()
const { orders, fetch, loading } = useOrders()
const toast = useToast()
const verifyLink = ref<string | null>(null)
const sending = ref(false)
onMounted(() => {
  void fetch()
  if (!reading.loaded) void reading.load()
})
async function resend() {
  sending.value = true
  try {
    verifyLink.value = await auth.sendVerification()
    toast.success('Doğrulama bağlantısı gönderildi.')
  } catch (e) {
    toast.error(toApiError(e).message)
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <div>
    <h1 class="page-title">Hoş geldiniz, {{ auth.displayName }}</h1>
    <div v-if="auth.user && !auth.user.emailVerified" class="notice notice--warning hs__verify">
      <BaseIcon name="mail" :size="18" />
      <span>E-posta adresiniz henüz doğrulanmadı.</span>
      <BaseButton size="sm" variant="outline" :loading="sending" @click="resend">Doğrulama bağlantısını yeniden gönder</BaseButton>
      <NuxtLink v-if="verifyLink" :to="verifyLink" class="hs__demo">(Demo) Doğrula</NuxtLink>
    </div>
    <div class="hs__cards">
      <NuxtLink to="/hesabim/siparisler" class="hs__card"><BaseIcon name="box" :size="26" /><strong>{{ loading ? '…' : orders.length }}</strong><span>Sipariş</span></NuxtLink>
      <NuxtLink to="/hesabim/okuma-listem" class="hs__card"><BaseIcon name="heart" :size="26" /><strong>{{ reading.count }}</strong><span>Okuma Listemdeki Kitap</span></NuxtLink>
      <NuxtLink to="/sepet" class="hs__card"><BaseIcon name="basket" :size="26" /><strong>{{ cart.count }}</strong><span>Sepetteki Ürün</span></NuxtLink>
      <NuxtLink to="/hesabim/adresler" class="hs__card"><BaseIcon name="map-pin" :size="26" /><strong>→</strong><span>Adreslerim</span></NuxtLink>
    </div>
    <section class="hs__recent">
      <h2 class="section-title">Son Siparişlerim</h2>
      <DataState :loading="loading" skeleton="list" :empty="!orders.length" empty-icon="box" empty-text="Henüz siparişiniz bulunmuyor.">
        <template #empty-action><BaseButton to="/" size="sm">Alışverişe başla</BaseButton></template>
        <table class="table">
          <thead><tr><th>Sipariş No</th><th>Tarih</th><th>Durum</th><th>Tutar</th><th /></tr></thead>
          <tbody>
            <tr v-for="o in orders.slice(0, 5)" :key="o.id">
              <td><strong>{{ o.orderNo }}</strong></td>
              <td>{{ formatDateTr(o.createdAt) }}</td>
              <td><BaseBadge variant="status" :tone="o.status">{{ ORDER_STATUS_LABELS[o.status] }}</BaseBadge></td>
              <td>{{ formatPrice(o.total) }} TL</td>
              <td><NuxtLink :to="`/hesabim/siparisler/${o.id}`" class="hs__link">Detay</NuxtLink></td>
            </tr>
          </tbody>
        </table>
      </DataState>
    </section>
  </div>
</template>

<style scoped>
.hs__verify { margin-bottom: 18px; flex-wrap: wrap; }
.hs__demo { color: var(--navy-700); text-decoration: underline; }
.hs__cards { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; margin-bottom: 30px; }
.hs__card { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 20px 12px; border: 1px solid var(--line); border-radius: 8px; background: #fff; color: var(--navy-700); text-align: center; }
.hs__card:hover { box-shadow: var(--shadow-card); }
.hs__card strong { font-size: 26px; font-family: var(--font-head); }
.hs__card span { font-size: 12.5px; color: #555; }
.hs__recent .section-title { margin-bottom: 14px; }
.hs__link { color: var(--author); text-decoration: underline; }
@media (max-width: 760px) { .hs__cards { grid-template-columns: 1fr 1fr; } }
</style>
