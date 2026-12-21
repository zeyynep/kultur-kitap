<script setup lang="ts">
import type { Order } from '~/types'

definePageMeta({ layout: 'account', middleware: ['auth'] })
usePageSeo({ title: 'Sipariş Detayı', noindex: true })
const route = useRoute()
const order = ref<Order | null>(null)
const error = ref<unknown>(null)
const loading = ref(true)
async function load() {
  loading.value = true
  try {
    const r = await apiFetch<{ order: Order }>(`/api/me/orders/${String(route.params.id)}`)
    order.value = r.order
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
    <NuxtLink to="/hesabim/siparisler" class="sd__back"><BaseIcon name="chevron-left" :size="12" /> Siparişlerim</NuxtLink>
    <h1 class="page-title">Sipariş Detayı</h1>
    <DataState :loading="loading" :error="error" @retry="load">
      <OrderDetail v-if="order" :order="order" />
    </DataState>
  </div>
</template>

<style scoped>
.sd__back { font-size: 13px; color: var(--navy-700); display: inline-flex; align-items: center; gap: 4px; }
</style>
