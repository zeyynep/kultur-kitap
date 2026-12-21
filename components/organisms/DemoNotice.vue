<script setup lang="ts">
/** Firebase/API yapılandırma sorunlarını ve demo modunu kullanıcıya açıkça bildirir */
const auth = useAuthStore()
const dismissed = ref(false)
onMounted(() => {
  dismissed.value = sessionStorage.getItem('kk_notice') === '1'
})
function close() {
  dismissed.value = true
  sessionStorage.setItem('kk_notice', '1')
}
const message = computed(() => {
  if (auth.configError) return auth.configError
  if (auth.ready && auth.mode === 'demo') return 'Firebase yapılandırılmadı: üyelik, sepet ve siparişler yerel demo veritabanında saklanıyor. Firebase kurulumu için README dosyasına bakın.'
  return ''
})
</script>

<template>
  <ClientOnly>
    <div v-if="message && (!dismissed || auth.configError)" class="dn" :class="{ 'dn--error': auth.configError }" role="status">
      <BaseIcon :name="auth.configError ? 'alert' : 'info'" :size="16" />
      <span>{{ message }}</span>
      <button v-if="!auth.configError" type="button" aria-label="Bildirimi kapat" @click="close"><BaseIcon name="close" :size="14" /></button>
    </div>
  </ClientOnly>
</template>

<style scoped>
.dn { position: relative; z-index: 45; display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 12px; background: #fff8e6; color: #6b4b00; padding: 6px 14px; text-align: center; }
.dn--error { background: #fdecec; color: #8a1c1c; }
.dn button { border: 0; background: none; color: inherit; padding: 2px; }
</style>
