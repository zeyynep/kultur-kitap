<script setup lang="ts">
import type { User } from '~/types'

definePageMeta({ layout: 'admin', middleware: ['admin'] })
useHead({ title: 'Kullanıcılar' })
const users = ref<(User & { orderCount: number })[]>([])
const loading = ref(true)
const error = ref<unknown>(null)
const q = ref('')
async function load() {
  loading.value = true
  try {
    users.value = await apiFetch<(User & { orderCount: number })[]>('/api/admin/users')
  } catch (e) {
    error.value = toApiError(e)
  } finally {
    loading.value = false
  }
}
onMounted(load)
const filtered = computed(() => {
  const n = q.value.trim().toLocaleLowerCase('tr-TR')
  return n ? users.value.filter((u) => u.email.includes(n) || u.displayName.toLocaleLowerCase('tr-TR').includes(n)) : users.value
})
</script>

<template>
  <div>
    <h1 class="adm-title">Kullanıcılar</h1>
    <div class="adm-card">
      <BaseInput v-model="q" type="search" placeholder="Ad veya e-posta ara…" aria-label="Kullanıcı ara" class="au__search" />
      <DataState :loading="loading" :error="error" skeleton="list" :empty="!filtered.length" empty-text="Kullanıcı bulunamadı." @retry="load">
        <table class="table">
          <thead><tr><th>Ad Soyad</th><th>E-posta</th><th>Rol</th><th>Doğrulama</th><th>Sipariş</th><th>Kayıt</th><th /></tr></thead>
          <tbody>
            <tr v-for="u in filtered" :key="u.uid">
              <td><strong>{{ u.displayName }}</strong></td>
              <td>{{ u.email }}</td>
              <td><BaseBadge :variant="u.role === 'admin' ? 'best' : 'neutral'">{{ u.role === 'admin' ? 'Yönetici' : 'Müşteri' }}</BaseBadge></td>
              <td>{{ u.emailVerified ? '✓ Doğrulandı' : '—' }}</td>
              <td>{{ u.orderCount }}</td>
              <td>{{ formatDateTr(u.createdAt) }}</td>
              <td><BaseButton size="sm" variant="outline" :to="`/admin/kullanicilar/${u.uid}`">Görüntüle</BaseButton></td>
            </tr>
          </tbody>
        </table>
      </DataState>
    </div>
  </div>
</template>

<style scoped>
.au__search { max-width: 320px; margin-bottom: 12px; }
</style>
