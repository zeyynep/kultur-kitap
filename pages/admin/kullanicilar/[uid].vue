<script setup lang="ts">
import type { Address, Order, User } from '~/types'

definePageMeta({ layout: 'admin', middleware: ['admin'] })
useHead({ title: 'Kullanıcı Bilgileri' })
const route = useRoute()
const data = ref<{ user: User; orders: Order[]; addresses: Address[]; readingListCount: number } | null>(null)
const loading = ref(true)
const error = ref<unknown>(null)
async function load() {
  try {
    data.value = await apiFetch(`/api/admin/users/${String(route.params.uid)}`)
  } catch (e) {
    error.value = toApiError(e)
  } finally {
    loading.value = false
  }
}
onMounted(load)
</script>

<template>
  <div>
    <NuxtLink to="/admin/kullanicilar" class="auu__back"><BaseIcon name="chevron-left" :size="12" /> Kullanıcılar</NuxtLink>
    <h1 class="adm-title">Kullanıcı Bilgileri</h1>
    <DataState :loading="loading" :error="error" @retry="load">
      <template v-if="data">
        <div class="auu__grid">
          <section class="adm-card">
            <h2 class="auu__h">Profil</h2>
            <dl class="auu__dl">
              <dt>Ad Soyad</dt><dd>{{ data.user.displayName }}</dd>
              <dt>E-posta</dt><dd>{{ data.user.email }} <small>({{ data.user.emailVerified ? 'doğrulandı' : 'doğrulanmadı' }})</small></dd>
              <dt>Telefon</dt><dd>{{ data.user.phone || '—' }}</dd>
              <dt>Rol</dt><dd>{{ data.user.role === 'admin' ? 'Yönetici' : 'Müşteri' }}</dd>
              <dt>Kayıt</dt><dd>{{ formatDateTr(data.user.createdAt, true) }}</dd>
              <dt>Okuma listesi</dt><dd>{{ data.readingListCount }} kitap</dd>
            </dl>
          </section>
          <section class="adm-card">
            <h2 class="auu__h">Adresler ({{ data.addresses.length }})</h2>
            <AddressCard v-for="a in data.addresses" :key="a.id" :address="a" :editable="false" class="auu__addr" />
            <p v-if="!data.addresses.length" class="muted">Kayıtlı adres yok.</p>
          </section>
        </div>
        <section class="adm-card auu__orders">
          <h2 class="auu__h">Siparişler ({{ data.orders.length }})</h2>
          <table v-if="data.orders.length" class="table">
            <thead><tr><th>No</th><th>Tarih</th><th>Tutar</th><th>Durum</th></tr></thead>
            <tbody>
              <tr v-for="o in data.orders" :key="o.id">
                <td><NuxtLink :to="`/admin/siparisler/${o.id}`" class="auu__link">{{ o.orderNo }}</NuxtLink></td>
                <td>{{ formatDateTr(o.createdAt) }}</td>
                <td>{{ formatPrice(o.total) }} TL</td>
                <td><BaseBadge variant="status" :tone="o.status">{{ ORDER_STATUS_LABELS[o.status] }}</BaseBadge></td>
              </tr>
            </tbody>
          </table>
          <p v-else class="muted">Sipariş yok.</p>
        </section>
      </template>
    </DataState>
  </div>
</template>

<style scoped>
.auu__back { font-size: 13px; color: #1d4ed8; display: inline-flex; gap: 4px; align-items: center; }
.auu__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.auu__h { font-size: 15px; margin-bottom: 10px; }
.auu__dl { display: grid; grid-template-columns: 120px 1fr; gap: 6px; font-size: 13.5px; margin: 0; }
.auu__dl dt { color: #64748b; }
.auu__dl dd { margin: 0; }
.auu__addr { margin-bottom: 8px; }
.auu__orders { margin-top: 14px; }
.auu__link { color: #1d4ed8; text-decoration: underline; }
@media (max-width: 900px) { .auu__grid { grid-template-columns: 1fr; } }
</style>
