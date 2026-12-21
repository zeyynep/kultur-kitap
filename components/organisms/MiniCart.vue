<script setup lang="ts">
/**
 * Header'daki çerçeveli sepet kutusu ve açılır mini sepet.
 * Referansta sepet kutusu doğrudan sepet sayfasına gider; mini sepet önizlemesi ödev gereği eklenmiştir (EKLENDİ).
 */
const cart = useCartStore()
const ui = useUiStore()
const root = ref<HTMLElement | null>(null)
let closeTimer: ReturnType<typeof setTimeout> | null = null

function show() {
  if (closeTimer) clearTimeout(closeTimer)
  ui.miniCartOpen = true
}
function hide() {
  closeTimer = setTimeout(() => {
    ui.miniCartOpen = false
  }, 200)
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') ui.miniCartOpen = false
}
const lines = computed(() => cart.lines.slice(0, 4))
</script>

<template>
  <div ref="root" class="mc" @mouseenter="show" @mouseleave="hide" @focusin="show" @focusout="hide" @keydown="onKey">
    <NuxtLink to="/sepet" class="mc__box" :aria-label="`Sepetim, ${cart.count} ürün`">
      <BaseIcon name="basket" :size="20" />
      <ClientOnly><span class="mc__count">{{ cart.count }}</span><template #fallback><span class="mc__count">0</span></template></ClientOnly>
    </NuxtLink>
    <ClientOnly>
      <div v-if="ui.miniCartOpen" class="mc__panel" role="dialog" aria-label="Sepet önizlemesi">
        <template v-if="cart.isEmpty">
          <p class="mc__empty"><BaseIcon name="basket" :size="28" />Sepetiniz boş.</p>
        </template>
        <template v-else>
          <ul class="mc__list">
            <li v-for="l in lines" :key="l.bookId" class="mc__item">
              <img :src="l.book.coverImage" :alt="l.book.title" width="34" height="54">
              <div>
                <NuxtLink :to="`/kitap/${l.book.slug}`" class="mc__title">{{ l.book.title }}</NuxtLink>
                <small>{{ l.quantity }} adet × {{ formatPrice(l.book.salePrice) }} TL</small>
              </div>
              <button type="button" class="mc__remove" :aria-label="`${l.book.title} ürününü çıkar`" @click="cart.remove(l.bookId)"><BaseIcon name="trash" :size="15" /></button>
            </li>
          </ul>
          <p v-if="cart.lines.length > lines.length" class="mc__more">+{{ cart.lines.length - lines.length }} kitap daha</p>
          <div class="mc__total"><span>Sepet Toplam</span><strong>{{ formatPrice(cart.subtotal) }} ₺</strong></div>
          <BaseButton to="/sepet" block icon="double-right">SEPETE GİT</BaseButton>
        </template>
      </div>
    </ClientOnly>
  </div>
</template>

<style scoped>
.mc { position: relative; }
.mc__box { display: flex; align-items: center; gap: 10px; border: 1.5px solid #fff; border-radius: 6px; padding: 4px 10px; color: #fff; height: 34px; }
.mc__count { font-size: 20px; font-weight: 700; min-width: 12px; text-align: center; }
.mc__panel { position: absolute; right: 0; top: calc(100% + 10px); width: 320px; background: #fff; color: #333; border-radius: 6px; box-shadow: var(--shadow-pop); padding: 12px; z-index: 70; }
.mc__panel::before { content: ''; position: absolute; top: -10px; left: 0; right: 0; height: 10px; }
.mc__empty { display: flex; flex-direction: column; align-items: center; gap: 8px; color: #777; margin: 12px 0; }
.mc__list { list-style: none; padding: 0; margin: 0; }
.mc__item { display: grid; grid-template-columns: 34px 1fr auto; gap: 10px; align-items: center; padding: 8px 0; border-bottom: 1px solid var(--line); }
.mc__item img { width: 34px; height: auto; }
.mc__title { display: block; font-weight: 700; font-size: 13px; line-height: 1.25; }
.mc__item small { color: #777; font-size: 12px; }
.mc__remove { border: 0; background: none; color: #d44; padding: 4px; }
.mc__more { font-size: 12px; color: #777; margin: 6px 0 0; }
.mc__total { display: flex; justify-content: space-between; margin: 10px 0; font-size: 14px; }
@media (max-width: 1023px) { .mc__panel { display: none; } }
</style>
