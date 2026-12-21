<script setup lang="ts">
/** Hamburger menüden soldan açılan "KATEGORİLER" çekmecesi (referanstaki gibi) */
const ui = useUiStore()
const store = useCatalogStore()
const auth = useAuthStore()
const panel = ref<HTMLElement | null>(null)

watch(() => ui.categoryDrawerOpen, async (open) => {
  if (!import.meta.client) return
  document.body.style.overflow = open ? 'hidden' : ''
  if (open) {
    void store.fetchCategories()
    await nextTick()
    panel.value?.querySelector<HTMLElement>('button, a')?.focus()
  }
})
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape' && ui.categoryDrawerOpen) ui.toggleDrawer(false)
}
onMounted(() => document.addEventListener('keydown', onKey))
onBeforeUnmount(() => document.removeEventListener('keydown', onKey))
const route = useRoute()
watch(() => route.fullPath, () => ui.toggleDrawer(false))
</script>

<template>
  <Teleport to="body">
    <div v-if="ui.categoryDrawerOpen" class="drawer" @mousedown.self="ui.toggleDrawer(false)">
      <aside ref="panel" class="drawer__panel" role="dialog" aria-modal="true" aria-label="Kategoriler">
        <div class="drawer__head">
          <span class="drawer__title">KATEGORİLER</span>
          <button type="button" class="drawer__close" aria-label="Menüyü kapat" @click="ui.toggleDrawer(false)"><BaseIcon name="close" :size="16" /></button>
        </div>
        <nav class="drawer__quick" aria-label="Hızlı bağlantılar">
          <NuxtLink to="/yeni-cikanlar">Yeni Çıkanlar</NuxtLink>
          <NuxtLink to="/cok-satanlar">Çok Satanlar</NuxtLink>
          <NuxtLink to="/kitapcilarimiz-oneriyor">Kitapçılarımız Öneriyor</NuxtLink>
          <NuxtLink to="/yazarlar">Yazarlar</NuxtLink>
          <NuxtLink to="/diziler">Kitap Dizileri</NuxtLink>
          <NuxtLink v-if="!auth.isLoggedIn" to="/uyelik/giris">Üye Girişi / Kayıt</NuxtLink>
          <NuxtLink v-else to="/hesabim">Hesabım</NuxtLink>
        </nav>
        <DataState :loading="store.status === 'loading' || store.status === 'idle'" :error="store.status === 'error' ? { message: 'Kategoriler yüklenemedi.' } : null" @retry="store.fetchCategories(true)">
          <ul class="drawer__list">
            <NavigationItem v-for="c in store.categories" :key="c.id" :category="c" @navigate="ui.toggleDrawer(false)" />
            <li class="drawer__blog"><NuxtLink to="/blog">Blog</NuxtLink></li>
          </ul>
        </DataState>
      </aside>
    </div>
  </Teleport>
</template>

<style scoped>
.drawer { position: fixed; inset: 0; z-index: 900; background: rgb(0 0 0 / 55%); }
.drawer__panel { position: absolute; top: 0; left: 0; bottom: 0; width: 300px; max-width: 86vw; background: #fff; overflow-y: auto; padding-bottom: 30px; animation: slide 0.2s ease-out; }
@keyframes slide { from { transform: translateX(-100%); } to { transform: translateX(0); } }
.drawer__head { position: sticky; top: 0; z-index: 2; display: flex; }
.drawer__title { flex: 1; background: var(--navy-700); color: #fff; text-align: center; font-size: 18px; padding: 8px 0 12px; position: relative; }
.drawer__title::after { content: ''; position: absolute; left: 50%; bottom: -10px; transform: translateX(-50%); border-left: 50px solid transparent; border-right: 50px solid transparent; border-top: 10px solid var(--navy-700); }
.drawer__close { position: fixed; left: min(300px, 86vw); top: 0; width: 38px; height: 38px; border: 0; background: var(--navy-700); color: #fff; display: grid; place-items: center; }
.drawer__quick { display: flex; flex-wrap: wrap; gap: 6px; padding: 22px 10px 10px; border-bottom: 1px solid var(--line); }
.drawer__quick a { font-size: 11.5px; background: var(--grey-bg); padding: 4px 8px; border-radius: 3px; }
.drawer__quick a:hover { background: var(--navy-700); color: #fff; }
.drawer__list { padding: 10px 10px 0; margin: 0; }
.drawer__blog { list-style: none; padding: 6px 0; font-size: 12.5px; }
/* Masaüstünde hızlı bağlantılar header'da olduğu için referanstaki gibi yalnızca kategori listesi gösterilir */
@media (min-width: 1200px) {
  .drawer__quick { display: none; }
  .drawer__list { padding-top: 22px; }
}
</style>
