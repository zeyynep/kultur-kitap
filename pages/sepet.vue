<script setup lang="ts">
/**
 * Sepet (CSR) — referanstaki düzen: "Fiyat ve Stok kontrolü için 0:59 saniye kaldı" sayacı, lacivert başlıklı tablo,
 * sağda kesikli çerçeveli özet, indirim kodu ve turuncu "SEPETİ ONAYLA".
 */
import type { BookSummary } from '~/types'

definePageMeta({ layout: 'checkout' })
usePageSeo({ title: 'Sepet', noindex: true })
const cart = useCartStore()
const ui = useUiStore()
const toast = useToast()
const validating = ref(false)
const countdown = ref(60)
const couponDraft = ref('')
const couponBusy = ref(false)
let timer: ReturnType<typeof setInterval> | null = null

async function revalidate(showMessages = true) {
  if (cart.isEmpty) return
  validating.value = true
  try {
    const v = await cart.validate()
    if (showMessages) v.messages.forEach((m) => toast.warning(m))
  } catch (e) {
    toast.error(toApiError(e).message)
  } finally {
    validating.value = false
    countdown.value = 60
  }
}

onMounted(async () => {
  if (!cart.loaded) await cart.load()
  couponDraft.value = cart.couponCode ?? ''
  await revalidate()
  timer = setInterval(() => {
    countdown.value -= 1
    if (countdown.value <= 0) void revalidate()
  }, 1000)
})
onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})

const totals = computed(() => {
  const v = cart.validation
  const subtotal = cart.subtotal
  const discount = v?.couponDiscount ?? 0
  const after = roundMoney(subtotal - discount)
  return { subtotal, discount, after, remaining: Math.max(0, roundMoney(FREE_SHIPPING_THRESHOLD - after)) }
})

async function updateQty(bookId: string, q: number) {
  try {
    const result = await cart.setQuantity(bookId, q)
    const book = cart.books[bookId]
    if (book && q > book.stock) toast.warning(`Stokta yalnızca ${book.stock} adet bulunuyor.`)
    if (result === 0) toast.info('Ürün sepetten çıkarıldı.')
    if (cart.couponCode) await revalidate(false)
  } catch (e) {
    toast.error(toApiError(e).message)
  }
}
async function remove(book: BookSummary) {
  if (!(await ui.ask({ title: 'Ürünü çıkar', message: `“${book.title}” sepetinizden çıkarılsın mı?`, confirmText: 'Çıkar', danger: true }))) return
  await cart.remove(book.id)
  toast.info(`“${book.title}” sepetten çıkarıldı.`)
}
async function clearAll() {
  if (!(await ui.ask({ title: 'Sepeti temizle', message: 'Sepetinizdeki tüm ürünler silinecek. Emin misiniz?', confirmText: 'Sepeti Temizle', danger: true }))) return
  await cart.clear()
  toast.info('Sepetiniz temizlendi.')
}
async function applyCoupon() {
  const code = couponDraft.value.trim()
  if (!code) {
    toast.error('Lütfen bir indirim kodu girin.')
    return
  }
  couponBusy.value = true
  cart.setCoupon(code)
  try {
    const v = await cart.validate()
    if (v.couponError) {
      toast.error(v.couponError)
      cart.setCoupon(null)
    } else toast.success(`İndirim kodu uygulandı: -${formatPrice(v.couponDiscount)} TL`)
  } catch (e) {
    toast.error(toApiError(e).message)
  } finally {
    couponBusy.value = false
  }
}
function removeCoupon() {
  cart.setCoupon(null)
  couponDraft.value = ''
  void revalidate(false)
}

const { data: suggestions } = await useApiData<BookSummary[]>('cart-suggestions', '/api/best-sellers', { query: () => ({ period: 'aylik', limit: 14 }), server: false, lazy: true })
const filteredSuggestions = computed(() => (suggestions.value ?? []).filter((b) => !cart.items.some((i) => i.bookId === b.id) && b.stock > 0))
</script>

<template>
  <div class="cart">
    <h1 class="sr-only">Sepetim</h1>
    <div v-if="!cart.loaded" class="cart__loading"><BaseSpinner /> Sepetiniz yükleniyor…</div>
    <DataState v-else :empty="cart.isEmpty" empty-icon="basket" empty-text="Sepetiniz boş.">
      <template #empty-action>
        <p class="muted">Kitaplarımıza göz atarak sepetinize ekleyebilirsiniz.</p>
        <BaseButton to="/">Alışverişe Başla</BaseButton>
      </template>
      <div class="cart__grid">
        <section class="cart__main">
          <p class="cart__timer" aria-live="polite">
            <template v-if="validating"><BaseSpinner :size="14" /> Fiyat ve stok kontrol ediliyor…</template>
            <template v-else>Fiyat ve Stok kontrolü için <span class="cart__sec">0:{{ String(countdown).padStart(2, '0') }}</span> saniye kaldı</template>
          </p>
          <table class="cart__table table">
            <thead>
              <tr>
                <th><span class="sr-only">Kapak</span></th>
                <th>Kitap Adı</th>
                <th class="c">Etiket<br>Fiyat</th>
                <th class="c">İndirim</th>
                <th class="c">Size Özel<br>Fiyat</th>
                <th class="c">Adet</th>
                <th class="r">Toplam</th>
              </tr>
            </thead>
            <tbody>
              <CartItem v-for="l in cart.lines" :key="l.bookId" :book="l.book" :quantity="l.quantity" @update="(q) => updateQty(l.bookId, q)" @remove="remove(l.book)" />
            </tbody>
          </table>
          <div class="cart__actions">
            <BaseButton variant="outline" to="/" icon="chevron-left">Alışverişe Devam Et</BaseButton>
            <BaseButton variant="ghost" icon="trash" @click="clearAll">Sepeti Temizle</BaseButton>
          </div>
        </section>
        <aside class="cart__side">
          <div class="dashed-box cart__summary">
            <dl class="cart__dl">
              <div><dt>Başlık</dt><dd>: {{ cart.titleCount }}</dd></div>
              <div><dt>Adet</dt><dd>: {{ cart.count }}</dd></div>
              <div class="cart__listtotal"><dt>Etiket Toplam</dt><dd>: <del>{{ formatPrice(cart.listTotal) }} ₺</del></dd></div>
              <div v-if="totals.discount > 0" class="cart__coupon-line"><dt>İndirim ({{ cart.validation?.couponCode }})</dt><dd>: -{{ formatPrice(totals.discount) }} ₺</dd></div>
              <div class="cart__total"><dt>Sepet Toplam</dt><dd>: <strong>{{ formatPrice(totals.after) }} ₺</strong></dd></div>
            </dl>
            <p class="notice notice--info cart__ship">
              <BaseIcon name="truck" :size="26" />
              <span v-if="totals.remaining > 0"><u>{{ formatPrice(totals.remaining) }}</u> liralık daha alışveriş yaparsanız kargo ücretsiz.</span>
              <span v-else>Tebrikler! Kargonuz ücretsiz.</span>
            </p>
            <form class="cart__coupon" @submit.prevent="applyCoupon">
              <label for="coupon" class="sr-only">İndirim kodu</label>
              <input id="coupon" v-model="couponDraft" placeholder="İndirim Kodu Gir" :disabled="!!cart.validation?.couponCode">
              <button v-if="!cart.validation?.couponCode" type="submit" :disabled="couponBusy"><BaseIcon name="gift" :size="16" /> UYGULA</button>
              <button v-else type="button" @click="removeCoupon"><BaseIcon name="close" :size="14" /> KALDIR</button>
            </form>
            <BaseButton to="/odeme" size="lg" block icon="double-right" class="cart__confirm">SEPETİ ONAYLA</BaseButton>
            <p class="notice notice--success cart__info"><BaseIcon name="question" :size="30" /> Hafta içi saat 10:00'a kadar verilen siparişleriniz aynı gün kargoya verilmektedir.</p>
          </div>
        </aside>
      </div>
    </DataState>

    <section v-if="filteredSuggestions.length" class="section">
      <SectionHeading title="Sepetinize Ekleyebileceğiniz Kitaplarımız" />
      <BookCarousel :books="filteredSuggestions" label="Sepetinize ekleyebileceğiniz kitaplar" />
    </section>
  </div>
</template>

<style scoped>
.cart__loading { display: flex; gap: 10px; align-items: center; justify-content: center; padding: 60px; }
.cart__grid { display: grid; grid-template-columns: minmax(0, 1fr) 310px; gap: 40px; align-items: start; }
.cart__timer { text-align: right; color: var(--red-500); font-size: 13px; display: flex; justify-content: flex-end; align-items: center; gap: 6px; }
.cart__sec { background: var(--red-500); color: #fff; font-weight: 700; padding: 1px 6px; border-radius: 3px; }
.cart__table { border-radius: 6px 6px 0 0; overflow: hidden; }
.cart__table th { padding: 14px 10px; }
.c { text-align: center !important; }
.r { text-align: right !important; }
.cart__actions { display: flex; justify-content: space-between; margin-top: 16px; flex-wrap: wrap; gap: 10px; }
.cart__summary { background: #fff; border-color: #cfcfcf; padding: 18px 16px; }
.cart__dl { margin: 0 0 14px; }
.cart__dl div { display: grid; grid-template-columns: 1fr 1fr; font-size: 12px; color: #444; }
.cart__dl dd { margin: 0; }
.cart__listtotal { color: #777 !important; }
.cart__coupon-line { color: var(--green-500) !important; font-weight: 700; }
.cart__total { font-size: 16px !important; color: #111 !important; margin-top: 4px; }
.cart__total strong { font-size: 20px; }
.cart__ship { font-size: 12.5px; margin: 0 -6px 18px; }
.cart__coupon { display: flex; border: 1px solid var(--navy-700); border-radius: 4px; overflow: hidden; margin: 22px 0 30px; }
.cart__coupon input { flex: 1; border: 0; padding: 12px; font-size: 14px; min-width: 0; outline: none; }
.cart__coupon button { border: 0; background: var(--navy-700); color: #fff; padding: 0 14px; display: flex; align-items: center; gap: 6px; font-size: 14px; }
.cart__confirm { font-family: var(--font-head); letter-spacing: 0.4px; }
.cart__info { margin-top: 22px; font-size: 11.5px; }
@media (max-width: 1000px) { .cart__grid { grid-template-columns: 1fr; } .cart__timer { justify-content: center; } }
@media (max-width: 760px) { .cart__table thead { display: none; } }
</style>
