<script setup lang="ts">
/**
 * Referans header: solda logo; sağda ÇOCUK alt markası, arama ikonu, "Üyelik", çerçeveli sepet kutusu ve kategori menüsü (hamburger).
 * Header sticky değildir (referansta da değil).
 */
const ui = useUiStore()
const auth = useAuthStore()
const cart = useCartStore()
const route = useRoute()
const searchOpen = ref(false)
const accountOpen = ref(false)
const accountRoot = ref<HTMLElement | null>(null)
const { logout } = useAuth()
const hydrated = useHydrated()
const freeShipping = FREE_SHIPPING_THRESHOLD
const loggedIn = computed(() => hydrated.value && auth.isLoggedIn)
const minimal = computed(() => route.path === '/sepet' || route.path.startsWith('/odeme'))
/** Referansta "KATEGORİLER" düğmesi yalnızca sol kategori menüsü olmayan sayfalarda (ör. anasayfa) görünür */
const showCategoriesButton = computed(() => !(route.path.startsWith('/kategori') || ['/cok-satanlar', '/yeni-cikanlar', '/tekrar-baskilar', '/kitaplar'].includes(route.path)))

function onAccountClick() {
  if (!auth.isLoggedIn) ui.openLogin()
  else accountOpen.value = !accountOpen.value
}
function onDoc(e: MouseEvent) {
  if (accountRoot.value && !accountRoot.value.contains(e.target as Node)) accountOpen.value = false
}
onMounted(() => document.addEventListener('click', onDoc))
onBeforeUnmount(() => document.removeEventListener('click', onDoc))
watch(() => route.fullPath, () => {
  searchOpen.value = false
  accountOpen.value = false
})
</script>

<template>
  <header class="hdr" :class="{ 'hdr--minimal': minimal }">
    <!-- Masaüstü (≥1200px) üst şerit — referanstaki "750 ₺ ve üzeri kargo ücretsiz…" satırı -->
    <div class="hdr__top">
      <span>{{ freeShipping }} ₺ ve üzeri kargo ücretsiz, güvenli ödeme (simülasyon)</span>
      <span class="hdr__top-links">
        <NuxtLink to="/siparis-takip"><BaseIcon name="truck" :size="15" /> Sipariş Takip</NuxtLink>
        <span aria-hidden="true">|</span>
        <NuxtLink to="/islem-rehberi">İşlem Rehberi</NuxtLink>
        <span aria-hidden="true">|</span>
        <NuxtLink to="/katalog"><BaseIcon name="users" :size="15" /> Katalog</NuxtLink>
      </span>
    </div>
    <div class="hdr__inner">
      <!-- Masaüstü sol menü: KATEGORİLER + kısa bağlantılar -->
      <nav class="hdr__nav" aria-label="Ana menü">
        <button v-if="showCategoriesButton" type="button" class="hdr__cats" :aria-expanded="ui.categoryDrawerOpen" @click="ui.toggleDrawer(true)">
          <BaseIcon name="menu" :size="13" /> KATEGORİLER
        </button>
        <NuxtLink to="/yeni-cikanlar">Yeni Çıkanlar</NuxtLink>
        <NuxtLink to="/cok-satanlar">Çok Satanlar</NuxtLink>
        <NuxtLink to="/kitabevleri">Kitabevlerimiz</NuxtLink>
        <NuxtLink to="/yazarlar">Yazarlar</NuxtLink>
      </nav>
      <NuxtLink to="/" class="hdr__logo" aria-label="Kültür Kitap Yayınları — Anasayfa"><BaseLogo /></NuxtLink>
      <div class="hdr__actions">
        <NuxtLink v-if="!minimal" to="/kategori/cocuk-okul-oncesi" class="hdr__kids" aria-label="Çocuk kitapları">
          <span class="hdr__kids-text">ÇOCUK</span>
          <span class="hdr__kids-flags" aria-hidden="true"><i /><i /><i /><i /></span>
        </NuxtLink>
        <div class="hdr__inline-search">
          <SearchBar variant="inline" />
        </div>
        <button type="button" class="hdr__icon" :aria-expanded="searchOpen" aria-controls="hdr-search" aria-label="Arama" @click="searchOpen = !searchOpen">
          <BaseIcon :name="searchOpen ? 'close' : 'search'" :size="20" />
        </button>
        <div ref="accountRoot" class="hdr__account">
          <button type="button" class="hdr__member" :aria-expanded="loggedIn ? accountOpen : undefined" @click.stop="onAccountClick">
            <BaseIcon name="user" :size="24" />
            <span class="hdr__member-text">{{ loggedIn ? 'Hesabım' : 'Üyelik' }}</span>
          </button>
          <div v-if="accountOpen && loggedIn" class="hdr__menu" role="menu">
            <p class="hdr__menu-name">{{ auth.displayName }}</p>
            <NuxtLink to="/hesabim" role="menuitem">Hesabım</NuxtLink>
            <NuxtLink to="/hesabim/siparisler" role="menuitem">Siparişlerim</NuxtLink>
            <NuxtLink to="/hesabim/okuma-listem" role="menuitem">Okuma Listem</NuxtLink>
            <NuxtLink to="/hesabim/adresler" role="menuitem">Adreslerim</NuxtLink>
            <NuxtLink v-if="auth.isAdmin" to="/admin" role="menuitem" class="hdr__menu-admin">Yönetim Paneli</NuxtLink>
            <button type="button" role="menuitem" @click="logout">Çıkış Yap</button>
          </div>
        </div>
        <MiniCart v-if="!minimal" />
        <button type="button" class="hdr__menu-btn" aria-label="Kategoriler menüsünü aç" :aria-expanded="ui.categoryDrawerOpen" @click="ui.toggleDrawer(true)">
          <span class="hdr__sep" aria-hidden="true">|</span>
          <BaseIcon name="menu" :size="22" />
        </button>
      </div>
    </div>
    <div v-if="searchOpen" id="hdr-search" class="hdr__search">
      <SearchBar autofocus @submitted="searchOpen = false" />
    </div>
    <span v-show="cart.syncing" class="sr-only" aria-live="polite">Sepet güncelleniyor</span>
  </header>
</template>

<style scoped>
.hdr { background: linear-gradient(180deg, var(--navy-800) 0%, var(--navy-600) 100%); color: #fff; position: relative; z-index: 40; }
.hdr__top, .hdr__nav, .hdr__inline-search { display: none; }
.hdr__inner { display: flex; align-items: center; justify-content: space-between; height: var(--header-h); padding: 0 14px 12px; }
.hdr__logo { display: block; padding-top: 2px; }
.hdr__actions { display: flex; align-items: center; gap: 18px; }
.hdr__kids { display: flex; flex-direction: column; align-items: center; line-height: 1; }
.hdr__kids-text { font-family: 'Trebuchet MS', var(--font-head); font-weight: 900; font-size: 22px; font-style: italic; background: linear-gradient(90deg, #ffd166, #f78fb3, #7bdff2); -webkit-background-clip: text; background-clip: text; color: transparent; letter-spacing: 0.5px; }
.hdr__kids-flags { display: flex; gap: 6px; margin-top: 3px; }
.hdr__kids-flags i { width: 0; height: 0; border-left: 4px solid transparent; border-right: 4px solid transparent; border-top: 6px solid #ffd166; }
.hdr__kids-flags i:nth-child(2) { border-top-color: #7bdff2; }
.hdr__kids-flags i:nth-child(3) { border-top-color: #f78fb3; }
.hdr__kids-flags i:nth-child(4) { border-top-color: #b8f2a0; }
.hdr__icon { border: 0; background: transparent; color: #fff; padding: 6px; }
.hdr__account { position: relative; }
.hdr__member { display: flex; align-items: center; gap: 8px; border: 0; background: transparent; color: #fff; font-size: 13px; }
.hdr__menu { position: absolute; right: 0; top: calc(100% + 10px); background: #fff; color: #333; min-width: 200px; border-radius: 6px; box-shadow: var(--shadow-pop); padding: 6px 0; z-index: 70; }
.hdr__menu-name { font-weight: 700; color: var(--navy-700); padding: 6px 14px 8px; margin: 0; border-bottom: 1px solid var(--line); font-size: 13px; }
.hdr__menu a, .hdr__menu button { display: block; width: 100%; text-align: left; padding: 8px 14px; font-size: 13.5px; border: 0; background: none; }
.hdr__menu a:hover, .hdr__menu button:hover { background: #f2f5fb; color: var(--navy-700); }
.hdr__menu-admin { color: var(--orange-600); font-weight: 700; }
.hdr__menu-btn { display: flex; align-items: center; gap: 14px; border: 0; background: transparent; color: #fff; }
.hdr__sep { font-size: 20px; opacity: 0.85; }
.hdr__search { position: absolute; left: 0; right: 0; top: calc(var(--header-h) - 14px); padding: 0 16px; max-width: 900px; margin: 0 auto; z-index: 80; }

/* ---- Masaüstü: referanstaki iki satırlı header (≥1200px) ---- */
@media (min-width: 1200px) {
  .hdr { background: var(--navy-band); padding-bottom: 8px; }
  .hdr__top { display: flex; justify-content: space-between; align-items: center; height: 32px; padding-top: 3px; margin: 0 2.5%; border-bottom: 1px solid rgb(255 255 255 / 28%); font-size: 11px; }
  .hdr__top-links { display: flex; align-items: center; gap: 8px; }
  .hdr__top-links a { display: inline-flex; align-items: center; gap: 6px; }
  .hdr__top-links a:hover, .hdr__nav a:hover { text-decoration: underline; }
  .hdr__inner { position: relative; height: 73px; padding: 0 2.5%; }
  .hdr__nav { display: flex; align-items: center; gap: 25px; font-size: 11px; }
  .hdr__cats { display: inline-flex; align-items: center; gap: 3px; height: 31px; padding: 0 10px; border: 1px solid #fff; border-radius: 6px; background: transparent; color: #fff; font-size: 11px; margin-right: -11px; }
  .hdr__cats:hover { background: rgb(255 255 255 / 12%); }
  .hdr__logo { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -52%); padding: 0; }
  .hdr__actions { gap: 0; }
  .hdr__kids { margin-right: 21px; }
  .hdr__inline-search { display: block; width: clamp(200px, calc(173px + 7.55vw), 380px); margin-right: 18px; }
  .hdr__icon, .hdr__menu-btn { display: none; }
  .hdr__member { margin-right: 11px; padding: 0; gap: 2px; font-size: 12px; }
  .hdr__logo :deep(svg) { width: 118px; height: 47px; }
  .hdr__kids-text { font-size: 19px; }
  .hdr__search { display: none; }
  .hdr--minimal .hdr__nav { visibility: hidden; }
}
@media (max-width: 1023px) {
  .hdr__inner { height: 70px; }
  .hdr__kids, .hdr__member-text, .hdr__menu-btn .hdr__sep { display: none; }
  .hdr__search { top: 58px; }
}
@media (max-width: 560px) {
  .hdr__account, .hdr__icon { display: none; }
}
</style>
