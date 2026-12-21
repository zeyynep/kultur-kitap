<script setup lang="ts">
/** Mobil alt menü (referanstaki gibi): Anasayfa, Arama, ortada Sepetim, Üyelik, Menü */
const ui = useUiStore()
const auth = useAuthStore()
const cart = useCartStore()
const hydrated = useHydrated()
function account() {
  if (auth.isLoggedIn) void navigateTo('/hesabim')
  else ui.openLogin()
}
</script>

<template>
  <nav class="mbn" aria-label="Mobil menü">
    <NuxtLink to="/" class="mbn__item"><BaseIcon name="home" :size="20" /><span>Anasayfa</span></NuxtLink>
    <NuxtLink to="/arama" class="mbn__item"><BaseIcon name="search" :size="20" /><span>Arama</span></NuxtLink>
    <NuxtLink to="/sepet" class="mbn__item mbn__cart">
      <span class="mbn__bubble"><BaseIcon name="basket" :size="24" /><ClientOnly><b v-if="cart.count" class="mbn__count">{{ cart.count }}</b></ClientOnly></span>
      <span>Sepetim</span>
    </NuxtLink>
    <button type="button" class="mbn__item" @click="account"><BaseIcon name="user" :size="20" /><span>{{ hydrated && auth.isLoggedIn ? 'Hesabım' : 'Üyelik' }}</span></button>
    <button type="button" class="mbn__item" :aria-expanded="ui.categoryDrawerOpen" @click="ui.toggleDrawer(true)"><BaseIcon name="menu" :size="20" /><span>Menü</span></button>
  </nav>
</template>

<style scoped>
.mbn { display: none; }
@media (max-width: 1023px) {
  .mbn { position: fixed; left: 0; right: 0; bottom: 0; z-index: 800; height: var(--mobile-nav-h); background: var(--navy-700); border-radius: 14px 14px 0 0; display: grid; grid-template-columns: repeat(5, 1fr); align-items: end; padding-bottom: 6px; box-shadow: 0 -4px 14px rgb(0 0 0 / 20%); }
  .mbn__item { display: flex; flex-direction: column; align-items: center; gap: 3px; color: #fff; font-size: 10px; border: 0; background: none; }
  .mbn__bubble { position: relative; width: 54px; height: 54px; border-radius: 50%; background: var(--navy-700); border: 3px solid #fff; display: grid; place-items: center; margin-top: -26px; }
  .mbn__count { position: absolute; top: -4px; right: -4px; background: var(--orange-500); color: #fff; border-radius: 10px; min-width: 20px; height: 20px; font-size: 11px; display: grid; place-items: center; padding: 0 4px; }
}
</style>
