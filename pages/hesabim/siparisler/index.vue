<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: ['auth'] })
usePageSeo({ title: 'Siparişlerim', noindex: true })
const { orders, loading, error, fetch } = useOrders()
onMounted(fetch)
</script>

<template>
  <div>
    <h1 class="page-title">Siparişlerim</h1>
    <DataState :loading="loading" :error="error ? { message: error } : null" skeleton="list" :empty="!orders.length" empty-icon="box" empty-text="Siparişiniz bulunmuyor." @retry="fetch">
      <template #empty-action><BaseButton to="/" size="sm">Alışverişe başla</BaseButton></template>
      <ul class="sp">
        <li v-for="o in orders" :key="o.id" class="sp__item">
          <div class="sp__covers"><img v-for="i in o.items.slice(0, 3)" :key="i.bookId" :src="i.coverImage" :alt="i.title" width="34" height="54" loading="lazy"></div>
          <div class="sp__info">
            <strong>{{ o.orderNo }}</strong>
            <small>{{ formatDateTr(o.createdAt, true) }} · {{ o.items.reduce((a, i) => a + i.quantity, 0) }} ürün</small>
          </div>
          <BaseBadge variant="status" :tone="o.status">{{ ORDER_STATUS_LABELS[o.status] }}</BaseBadge>
          <strong class="sp__total">{{ formatPrice(o.total) }} TL</strong>
          <BaseButton :to="`/hesabim/siparisler/${o.id}`" size="sm" variant="outline">Detay</BaseButton>
        </li>
      </ul>
    </DataState>
  </div>
</template>

<style scoped>
.sp { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 10px; }
.sp__item { display: grid; grid-template-columns: 120px 1fr auto auto auto; gap: 16px; align-items: center; border: 1px solid var(--line); border-radius: 8px; padding: 12px 14px; background: #fff; }
.sp__covers { display: flex; gap: 4px; }
.sp__covers img { width: 34px; height: auto; box-shadow: 0 1px 3px rgb(0 0 0 / 20%); }
.sp__info small { display: block; color: var(--muted); font-size: 12px; }
.sp__total { font-size: 15px; }
@media (max-width: 760px) { .sp__item { grid-template-columns: 1fr auto; } .sp__covers { display: none; } }
</style>
