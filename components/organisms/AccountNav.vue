<script setup lang="ts">
const auth = useAuthStore()
const { logout } = useAuth()
const links = [
  { to: '/hesabim', label: 'Hesap Özeti', icon: 'grid', exact: true },
  { to: '/hesabim/profil', label: 'Profilim', icon: 'user' },
  { to: '/hesabim/siparisler', label: 'Siparişlerim', icon: 'box' },
  { to: '/hesabim/adresler', label: 'Adreslerim', icon: 'map-pin' },
  { to: '/hesabim/okuma-listem', label: 'Okuma Listem', icon: 'heart' }
] as const
const route = useRoute()
const isActive = (to: string, exact = false) => (exact ? route.path === to : route.path.startsWith(to))
</script>

<template>
  <nav class="an" aria-label="Hesap menüsü">
    <div class="an__user">
      <BaseAvatar :name="auth.displayName || 'Üye'" :size="44" />
      <div><strong>{{ auth.displayName }}</strong><small>{{ auth.user?.email }}</small></div>
    </div>
    <NuxtLink v-for="l in links" :key="l.to" :to="l.to" class="an__link" :class="{ 'is-active': isActive(l.to, 'exact' in l) }">
      <BaseIcon :name="l.icon" :size="16" /> {{ l.label }}
    </NuxtLink>
    <NuxtLink v-if="auth.isAdmin" to="/admin" class="an__link an__link--admin"><BaseIcon name="sliders" :size="16" /> Yönetim Paneli</NuxtLink>
    <button type="button" class="an__link an__logout" @click="logout"><BaseIcon name="logout" :size="16" /> Çıkış Yap</button>
  </nav>
</template>

<style scoped>
.an { display: flex; flex-direction: column; background: #fff; border: 1px solid var(--line); border-radius: 8px; overflow: hidden; }
.an__user { display: flex; gap: 10px; align-items: center; padding: 16px; background: var(--navy-700); color: #fff; }
.an__user small { display: block; font-size: 11.5px; opacity: 0.85; word-break: break-all; }
.an__link { display: flex; align-items: center; gap: 10px; padding: 12px 16px; border: 0; border-bottom: 1px solid var(--line); background: #fff; font-size: 13.5px; text-align: left; color: #333; }
.an__link:hover { background: #f5f7fb; color: var(--navy-700); }
.an__link.is-active { color: var(--navy-700); font-weight: 700; box-shadow: inset 3px 0 0 var(--orange-500); background: #f5f7fb; }
.an__link--admin { color: var(--orange-600); }
.an__logout { color: var(--red-500); border-bottom: 0; }
</style>
