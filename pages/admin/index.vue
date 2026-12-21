<script setup lang="ts">
import type { AdminStats } from '~/types'

definePageMeta({ layout: 'admin', middleware: ['admin'] })
useHead({ title: 'Dashboard' })
const stats = ref<AdminStats | null>(null)
const error = ref<unknown>(null)
const loading = ref(true)
async function load() {
  loading.value = true
  error.value = null
  try {
    stats.value = await apiFetch<AdminStats>('/api/admin/stats')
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
    <h1 class="adm-title">Dashboard</h1>
    <DataState :loading="loading" :error="error" @retry="load">
      <template v-if="stats">
        <p class="db__backend">Veri deposu: <strong>{{ stats.dataBackend === 'firestore' ? 'Cloud Firestore' : 'Yerel JSON (demo modu)' }}</strong></p>
        <div class="db__cards">
          <div class="adm-card db__card"><BaseIcon name="book" :size="24" /><span>Toplam Kitap</span><strong>{{ stats.totalBooks }}</strong></div>
          <div class="adm-card db__card"><BaseIcon name="tag" :size="24" /><span>Toplam Kategori</span><strong>{{ stats.totalCategories }}</strong></div>
          <div class="adm-card db__card"><BaseIcon name="user" :size="24" /><span>Toplam Yazar</span><strong>{{ stats.totalAuthors }}</strong></div>
          <div class="adm-card db__card"><BaseIcon name="box" :size="24" /><span>Toplam Sipariş</span><strong>{{ stats.totalOrders }}</strong></div>
          <div class="adm-card db__card"><BaseIcon name="users" :size="24" /><span>Toplam Kullanıcı</span><strong>{{ stats.totalUsers }}</strong></div>
          <div class="adm-card db__card db__card--sales"><BaseIcon name="card" :size="24" /><span>Toplam Satış Tutarı</span><strong>{{ formatPrice(stats.totalSales) }} TL</strong></div>
        </div>
        <div class="db__grid">
          <section class="adm-card">
            <h2 class="db__h">Düşük Stoklu Kitaplar <small>(≤ 5 adet)</small></h2>
            <p v-if="!stats.lowStockBooks.length" class="muted">Düşük stoklu kitap yok.</p>
            <table v-else class="table">
              <thead><tr><th>Kitap</th><th>Stok</th><th /></tr></thead>
              <tbody>
                <tr v-for="b in stats.lowStockBooks" :key="b.id">
                  <td>{{ b.title }}</td>
                  <td><BaseBadge :variant="b.stock === 0 ? 'soldout' : 'best'">{{ b.stock === 0 ? 'TÜKENDİ' : b.stock }}</BaseBadge></td>
                  <td><NuxtLink :to="`/admin/kitaplar/${b.id}`" class="db__link">Düzenle</NuxtLink></td>
                </tr>
              </tbody>
            </table>
          </section>
          <section class="adm-card">
            <h2 class="db__h">Son Siparişler</h2>
            <p v-if="!stats.recentOrders.length" class="muted">Henüz sipariş yok.</p>
            <table v-else class="table">
              <thead><tr><th>No</th><th>Müşteri</th><th>Tutar</th><th>Durum</th></tr></thead>
              <tbody>
                <tr v-for="o in stats.recentOrders" :key="o.id">
                  <td><NuxtLink :to="`/admin/siparisler/${o.id}`" class="db__link">{{ o.orderNo }}</NuxtLink></td>
                  <td>{{ o.contact.fullName }}<small v-if="!o.userId" class="muted"> (misafir)</small></td>
                  <td>{{ formatPrice(o.total) }} TL</td>
                  <td><BaseBadge variant="status" :tone="o.status">{{ ORDER_STATUS_LABELS[o.status] }}</BaseBadge></td>
                </tr>
              </tbody>
            </table>
          </section>
        </div>
      </template>
    </DataState>
  </div>
</template>

<style scoped>
.db__backend { font-size: 13px; color: #475569; margin-top: -10px; }
.db__cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; margin-bottom: 20px; }
.db__card { display: grid; grid-template-columns: auto 1fr; grid-template-rows: auto auto; column-gap: 12px; align-items: center; color: #1e3a8a; }
.db__card :deep(.base-icon) { grid-row: span 2; background: #eff6ff; padding: 10px; border-radius: 10px; width: 44px; height: 44px; }
.db__card span { color: #64748b; font-size: 13px; }
.db__card strong { font-size: 24px; color: #0f172a; }
.db__card--sales strong { color: #15803d; }
.db__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.db__h { font-size: 16px; margin-bottom: 12px; }
.db__h small { color: #94a3b8; font-weight: 400; }
.db__link { color: #1d4ed8; text-decoration: underline; }
@media (max-width: 1100px) { .db__cards { grid-template-columns: 1fr 1fr; } .db__grid { grid-template-columns: 1fr; } }
</style>
