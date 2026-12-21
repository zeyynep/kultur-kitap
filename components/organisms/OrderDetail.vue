<script setup lang="ts">
/** Sipariş detayı: ürünler, adresler, tutarlar ve durum geçmişi (onay, takip, hesabım ve admin'de ortak) */
import type { Order } from '~/types'

defineProps<{ order: Order }>()
</script>

<template>
  <div class="od">
    <div class="od__head">
      <div><small>Sipariş No</small><strong>{{ order.orderNo }}</strong></div>
      <div><small>Sipariş Tarihi</small><strong>{{ formatDateTr(order.createdAt, true) }}</strong></div>
      <div><small>Durum</small><BaseBadge variant="status" :tone="order.status">{{ ORDER_STATUS_LABELS[order.status] }}</BaseBadge></div>
      <div><small>Toplam</small><strong>{{ formatPrice(order.total) }} TL</strong></div>
    </div>
    <table class="table od__table">
      <thead><tr><th>Kitap</th><th class="r">Birim Fiyat</th><th class="c">Adet</th><th class="r">Tutar</th></tr></thead>
      <tbody>
        <tr v-for="i in order.items" :key="i.bookId">
          <td class="od__book"><img :src="i.coverImage" :alt="i.title" width="32" height="50" loading="lazy"><span><NuxtLink :to="`/kitap/${i.slug}`">{{ i.title }}</NuxtLink><small>{{ i.authorName }}</small></span></td>
          <td class="r">{{ formatPrice(i.unitPrice) }} TL <del v-if="i.unitListPrice > i.unitPrice">{{ formatPrice(i.unitListPrice) }}</del></td>
          <td class="c">{{ i.quantity }}</td>
          <td class="r"><strong>{{ formatPrice(i.lineTotal) }} TL</strong></td>
        </tr>
      </tbody>
    </table>
    <div class="od__grid">
      <section>
        <h3>Teslimat Adresi</h3>
        <p>{{ order.shippingAddress.fullName }} · {{ order.shippingAddress.phone }}<br>{{ order.shippingAddress.line }}<br>{{ order.shippingAddress.district }} / {{ order.shippingAddress.city }} {{ order.shippingAddress.postalCode }}</p>
      </section>
      <section>
        <h3>Fatura Adresi</h3>
        <p>{{ order.billingAddress.fullName }}<br>{{ order.billingAddress.line }}<br>{{ order.billingAddress.district }} / {{ order.billingAddress.city }}</p>
      </section>
      <section>
        <h3>Kargo ve Ödeme</h3>
        <p>{{ CARRIER_LABELS[order.carrier] }}<br>{{ PAYMENT_LABELS[order.paymentMethod] }}<br><span v-if="order.note">Not: {{ order.note }}</span></p>
      </section>
      <section class="od__totals">
        <h3>Tutar</h3>
        <p><span>Ara toplam</span><span>{{ formatPrice(order.subtotal) }} TL</span></p>
        <p v-if="order.discountTotal"><span>İndirim ({{ order.couponCode }})</span><span>-{{ formatPrice(order.discountTotal) }} TL</span></p>
        <p><span>Kargo</span><span>{{ order.shippingFee ? `${formatPrice(order.shippingFee)} TL` : 'Ücretsiz' }}</span></p>
        <p class="od__total"><span>Genel Toplam</span><span>{{ formatPrice(order.total) }} TL</span></p>
      </section>
    </div>
    <section class="od__history">
      <h3>Durum Geçmişi</h3>
      <ol>
        <li v-for="(h, i) in order.statusHistory" :key="i"><BaseBadge variant="status" :tone="h.status">{{ ORDER_STATUS_LABELS[h.status] }}</BaseBadge> <small>{{ formatDateTr(h.at, true) }}</small></li>
      </ol>
    </section>
  </div>
</template>

<style scoped>
.od__head { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; background: var(--grey-bg); border-radius: 8px; padding: 14px 16px; margin-bottom: 18px; }
.od__head small { display: block; color: var(--muted); font-size: 11.5px; }
.od__head strong { font-size: 15px; }
.od__table { margin-bottom: 18px; }
.od__book { display: flex; gap: 10px; align-items: center; }
.od__book small { display: block; color: var(--author); font-size: 11px; }
.od__table del { color: #999; font-size: 11px; margin-left: 4px; }
.c { text-align: center !important; }
.r { text-align: right !important; }
.od__grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px; }
.od__grid h3, .od__history h3 { font-size: 14px; color: var(--navy-700); margin-bottom: 6px; }
.od__grid p { font-size: 13px; color: #444; }
.od__totals p { display: flex; justify-content: space-between; margin: 0 0 4px; }
.od__total { font-weight: 700; border-top: 1px solid var(--line); padding-top: 6px; color: #111 !important; }
.od__history ol { list-style: none; padding: 0; display: flex; flex-wrap: wrap; gap: 10px; }
.od__history small { color: var(--muted); }
@media (max-width: 900px) { .od__head, .od__grid { grid-template-columns: 1fr 1fr; } }
</style>
