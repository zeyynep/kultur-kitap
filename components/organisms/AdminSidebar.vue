<script setup lang="ts">
/** Yönetim paneli kenar menüsü — müşteri arayüzünden ayrı tasarım */
const route = useRoute()
const auth = useAuthStore()
const { logout } = useAuth()
const links = [
  { to: '/admin', label: 'Dashboard', icon: 'grid', exact: true },
  { to: '/admin/kitaplar', label: 'Kitaplar', icon: 'book' },
  { to: '/admin/kategoriler', label: 'Kategoriler', icon: 'tag' },
  { to: '/admin/yazarlar', label: 'Yazarlar', icon: 'user' },
  { to: '/admin/siparisler', label: 'Siparişler', icon: 'box' },
  { to: '/admin/kullanicilar', label: 'Kullanıcılar', icon: 'users' },
  { to: '/admin/icerik', label: 'İçerik Yönetimi', icon: 'file' }
] as const
const isActive = (to: string, exact = false) => (exact ? route.path === to : route.path.startsWith(to))
</script>

<template>
  <aside class="as">
    <NuxtLink to="/admin" class="as__brand"><BaseIcon name="book" :size="22" /> KK Yönetim</NuxtLink>
    <nav aria-label="Yönetim menüsü">
      <NuxtLink v-for="l in links" :key="l.to" :to="l.to" class="as__link" :class="{ 'is-active': isActive(l.to, 'exact' in l) }">
        <BaseIcon :name="l.icon" :size="17" /> {{ l.label }}
      </NuxtLink>
    </nav>
    <div class="as__foot">
      <small>{{ auth.user?.email }}</small>
      <NuxtLink to="/" class="as__site">Siteye dön</NuxtLink>
      <button type="button" class="as__logout" @click="logout">Çıkış</button>
    </div>
  </aside>
</template>

<style scoped>
.as { width: 230px; flex-shrink: 0; background: #0f172a; color: #cbd5e1; display: flex; flex-direction: column; min-height: 100vh; position: sticky; top: 0; }
.as__brand { display: flex; align-items: center; gap: 10px; color: #fff; font-weight: 700; font-size: 17px; padding: 20px 18px; border-bottom: 1px solid #1e293b; }
.as__link { display: flex; align-items: center; gap: 10px; padding: 11px 18px; font-size: 14px; }
.as__link:hover { background: #1e293b; color: #fff; }
.as__link.is-active { background: #1e3a8a; color: #fff; }
.as__foot { margin-top: auto; padding: 16px 18px; border-top: 1px solid #1e293b; display: flex; flex-direction: column; gap: 6px; font-size: 13px; }
.as__foot small { color: #94a3b8; word-break: break-all; }
.as__site { color: #93c5fd; }
.as__logout { border: 0; background: none; color: #fca5a5; text-align: left; padding: 0; }
@media (max-width: 900px) {
  .as { width: 100%; min-height: auto; position: static; }
  .as nav { display: flex; overflow-x: auto; }
  .as__link { white-space: nowrap; }
  .as__foot { flex-direction: row; align-items: center; gap: 14px; }
}
</style>
