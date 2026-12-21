<script setup lang="ts">
import type { Order, OrderStatus } from '~/types'

definePageMeta({ layout: 'admin', middleware: ['admin'] })
useHead({ title: 'Sipariş Detayı' })
const route = useRoute()
const ui = useUiStore()
const toast = useToast()
const order = ref<Order | null>(null)
const loading = ref(true)
const error = ref<unknown>(null)
const nextStatus = ref<OrderStatus | ''>('')
const saving = ref(false)
async function load() {
  loading.value = true
  try {
    order.value = await apiFetch<Order>(`/api/admin/orders/${String(route.params.id)}`)
    nextStatus.value = order.value.status
  } catch (e) {
    error.value = toApiError(e)
  } finally {
    loading.value = false
  }
}
onMounted(load)
const statusOptions = (Object.keys(ORDER_STATUS_LABELS) as OrderStatus[]).map((s) => ({ value: s, label: ORDER_STATUS_LABELS[s] }))
async function update() {
  if (!order.value || !nextStatus.value || nextStatus.value === order.value.status) return
  if (nextStatus.value === 'iptal' && !(await ui.ask({ title: 'Siparişi iptal et', message: 'Sipariş iptal edilecek ve ürünler stoğa geri eklenecek. Devam edilsin mi?', confirmText: 'İptal Et', danger: true }))) return
  saving.value = true
  try {
    order.value = await apiFetch<Order>(`/api/admin/orders/${order.value.id}/status`, { method: 'PATCH', body: { status: nextStatus.value } })
    toast.success(`Sipariş durumu “${ORDER_STATUS_LABELS[order.value.status]}” olarak güncellendi.`)
  } catch (e) {
    toast.error(toApiError(e).message)
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div>
    <NuxtLink to="/admin/siparisler" class="asd__back"><BaseIcon name="chevron-left" :size="12" /> Siparişler</NuxtLink>
    <h1 class="adm-title">Sipariş Detayı</h1>
    <DataState :loading="loading" :error="error" @retry="load">
      <template v-if="order">
        <div class="adm-card asd__status">
          <div><strong>Müşteri:</strong> {{ order.contact.fullName }} · {{ order.contact.email }} · {{ order.contact.phone }} <BaseBadge v-if="!order.userId" variant="neutral">Misafir</BaseBadge></div>
          <div class="asd__form">
            <BaseSelect v-model="nextStatus" :options="statusOptions" aria-label="Yeni durum" />
            <BaseButton variant="navy" :loading="saving" :disabled="nextStatus === order.status" @click="update">Durumu Güncelle</BaseButton>
          </div>
        </div>
        <div class="adm-card"><OrderDetail :order="order" /></div>
      </template>
    </DataState>
  </div>
</template>

<style scoped>
.asd__back { font-size: 13px; color: #1d4ed8; display: inline-flex; gap: 4px; align-items: center; }
.asd__status { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 14px; font-size: 13.5px; }
.asd__form { display: flex; gap: 8px; }
</style>
