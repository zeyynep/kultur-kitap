<script setup lang="ts">
import type { Order, OrderStatus, Pagination } from '~/types'

definePageMeta({ layout: 'admin', middleware: ['admin'] })
useHead({ title: 'Sipariş Yönetimi' })
const route = useRoute()
const router = useRouter()
const orders = ref<Order[]>([])
const pagination = ref<Pagination | null>(null)
const loading = ref(true)
const error = ref<unknown>(null)
const status = computed({
  get: () => (typeof route.query.status === 'string' ? route.query.status : ''),
  set: (v: string) => router.replace({ query: { status: v || undefined } })
})
const statusOptions = computed(() => [{ value: '', label: 'Tüm durumlar' }, ...(Object.keys(ORDER_STATUS_LABELS) as OrderStatus[]).map((s) => ({ value: s, label: ORDER_STATUS_LABELS[s] }))])
async function load() {
  loading.value = true
  error.value = null
  try {
    const r = await apiFetchPage<Order>('/api/admin/orders', { status: status.value || undefined, page: parsePage(route.query.page), limit: 20 })
    orders.value = r.data
    pagination.value = r.pagination
  } catch (e) {
    error.value = toApiError(e)
  } finally {
    loading.value = false
  }
}
watch(() => route.query, load)
onMounted(load)
</script>

<template>
  <div>
    <h1 class="adm-title">Sipariş Yönetimi</h1>
    <div class="adm-card">
      <div class="aso__tools"><BaseSelect v-model="status" :options="statusOptions" aria-label="Duruma göre filtrele" class="aso__sel" /><span v-if="pagination" class="muted">{{ pagination.total }} sipariş</span></div>
      <DataState :loading="loading" :error="error" skeleton="list" :empty="!orders.length" empty-icon="box" empty-text="Sipariş bulunamadı." @retry="load">
        <table class="table">
          <thead><tr><th>Sipariş No</th><th>Tarih</th><th>Müşteri</th><th>Ürün</th><th>Tutar</th><th>Ödeme</th><th>Durum</th><th /></tr></thead>
          <tbody>
            <tr v-for="o in orders" :key="o.id">
              <td><strong>{{ o.orderNo }}</strong></td>
              <td>{{ formatDateTr(o.createdAt, true) }}</td>
              <td>{{ o.contact.fullName }}<small class="aso__sub">{{ o.contact.email }}{{ o.userId ? '' : ' · misafir' }}</small></td>
              <td>{{ o.items.reduce((a, i) => a + i.quantity, 0) }}</td>
              <td>{{ formatPrice(o.total) }} TL</td>
              <td>{{ PAYMENT_LABELS[o.paymentMethod] }}</td>
              <td><BaseBadge variant="status" :tone="o.status">{{ ORDER_STATUS_LABELS[o.status] }}</BaseBadge></td>
              <td><BaseButton size="sm" variant="outline" :to="`/admin/siparisler/${o.id}`">Detay</BaseButton></td>
            </tr>
          </tbody>
        </table>
        <Pagination v-if="pagination" :page="pagination.page" :total-pages="pagination.totalPages" />
      </DataState>
    </div>
  </div>
</template>

<style scoped>
.aso__tools { display: flex; gap: 12px; align-items: center; margin-bottom: 12px; }
.aso__sel { max-width: 220px; }
.aso__sub { display: block; color: #94a3b8; font-size: 11px; }
</style>
