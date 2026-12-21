<script setup lang="ts">
/** Teslimat sayfasının sağındaki "Ödeme ve Kargo Bilgileriniz" kutusu */
const props = defineProps<{
  email: string
  subtotal: number
  discount: number
  shipping: number | null
  paymentLabel: string | null
  canSubmit: boolean
  submitting: boolean
}>()
defineEmits<{ (e: 'submit'): void }>()
const total = computed(() => roundMoney(props.subtotal - props.discount + (props.shipping ?? 0)))
</script>

<template>
  <aside class="cs">
    <h3 class="cs__title">Ödeme ve Kargo Bilgileriniz</h3>
    <p class="cs__hello"><strong>Merhaba;</strong><br>Sipariş bilgileriniz ({{ email || '—' }}) mail adresine gönderilecektir. Lütfen doğruluğunu kontrol ediniz.</p>
    <div class="cs__box">
      <p><span>Sepetiniz Toplam :</span><strong>{{ formatPrice(subtotal) }} TL</strong></p>
      <p v-if="discount > 0"><span>İndirim :</span><strong class="cs__discount">-{{ formatPrice(discount) }} TL</strong></p>
      <p><span>Ulaşım Bedeli :</span><strong>{{ formatPrice(shipping ?? 0) }} TL</strong></p>
      <p><span>Ödeme Şekli :</span><strong>{{ paymentLabel ?? '-------' }}</strong></p>
      <p class="cs__total"><span>Toplam :</span><strong>{{ formatPrice(total) }} TL</strong></p>
    </div>
    <slot />
    <button type="button" class="cs__submit" :disabled="!canSubmit || submitting" @click="$emit('submit')">
      <BaseSpinner v-if="submitting" :size="18" /> {{ submitting ? 'SİPARİŞ OLUŞTURULUYOR' : 'SİPARİŞİ TAMAMLA' }}
    </button>
    <p class="cs__sim"><BaseIcon name="info" :size="14" /> Bu bir eğitim projesidir. Gerçek ödeme alınmaz; ödeme adımı simüle edilir.</p>
  </aside>
</template>

<style scoped>
.cs { background: #f7f8fa; border-radius: 8px; padding: 20px 24px; position: sticky; top: 16px; }
.cs__title { text-align: center; font-weight: 400; font-size: 18px; padding-bottom: 14px; border-bottom: 1px dashed #ccc; margin-bottom: 18px; }
.cs__hello { font-size: 13px; }
.cs__box { background: #fff; border-radius: 6px; box-shadow: 0 2px 8px rgb(0 0 0 / 8%); padding: 16px 18px; margin: 18px 0; }
.cs__box p { display: flex; justify-content: flex-end; gap: 26px; margin: 0 0 12px; font-size: 14px; color: #555; }
.cs__box p span { text-align: right; }
.cs__box p strong { min-width: 90px; text-align: right; color: #222; }
.cs__discount { color: var(--green-500) !important; }
.cs__total { border-top: 1px solid var(--line); padding-top: 12px; font-size: 16px !important; }
.cs__submit { width: 100%; border: 0; background: var(--orange-500); color: #fff; font-size: 18px; padding: 12px; display: flex; align-items: center; justify-content: center; gap: 10px; }
.cs__submit:disabled { background: #a9a9a9; cursor: not-allowed; }
.cs__sim { display: flex; gap: 6px; font-size: 11.5px; color: #666; margin: 12px 0 0; }
</style>
