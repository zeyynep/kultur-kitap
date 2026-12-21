<script setup lang="ts">
/** E-posta doğrulama bağlantısının açıldığı sayfa (?token= veya Firebase ?oobCode=) */
definePageMeta({ layout: 'auth' })
usePageSeo({ title: 'E-posta Doğrulama', noindex: true })
const route = useRoute()
const auth = useAuthStore()
const status = ref<'loading' | 'ok' | 'error'>('loading')
const message = ref('')
onMounted(async () => {
  const token = typeof route.query.token === 'string' ? route.query.token : typeof route.query.oobCode === 'string' ? route.query.oobCode : ''
  if (!token) {
    status.value = 'error'
    message.value = 'Doğrulama bağlantısı eksik veya hatalı.'
    return
  }
  try {
    await auth.init()
    await auth.confirmVerification(token)
    status.value = 'ok'
  } catch (e) {
    status.value = 'error'
    message.value = toApiError(e).message
  }
})
</script>

<template>
  <div class="card-box auth-card dg">
    <h1 class="auth-card__title">E-posta Doğrulama</h1>
    <p v-if="status === 'loading'"><BaseSpinner :size="20" /> Doğrulanıyor…</p>
    <p v-else-if="status === 'ok'" class="notice notice--success"><BaseIcon name="check" :size="18" /> E-posta adresiniz doğrulandı. Teşekkür ederiz!</p>
    <p v-else class="notice notice--error" role="alert">{{ message }}</p>
    <BaseButton :to="auth.isLoggedIn ? '/hesabim' : '/uyelik/giris'" block>{{ auth.isLoggedIn ? 'Hesabıma git' : 'Giriş yap' }}</BaseButton>
  </div>
</template>

<style scoped>
.dg { display: flex; flex-direction: column; gap: 14px; text-align: center; }
</style>
