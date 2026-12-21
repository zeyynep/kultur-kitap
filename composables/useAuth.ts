/** Üyelik işlemleri için bileşen tarafı kolaylık katmanı */
export function useAuth() {
  const store = useAuthStore()
  const toast = useToast()
  const route = useRoute()

  async function logout() {
    await store.logout()
    toast.info('Oturumunuz kapatıldı.')
    if (route.path.startsWith('/hesabim') || route.path.startsWith('/admin')) await navigateTo('/')
  }

  return {
    user: computed(() => store.user),
    isLoggedIn: computed(() => store.isLoggedIn),
    isAdmin: computed(() => store.isAdmin),
    ready: computed(() => store.ready),
    mode: computed(() => store.mode),
    configError: computed(() => store.configError),
    login: store.login,
    register: store.register,
    logout,
    requestPasswordReset: store.requestPasswordReset,
    confirmPasswordReset: store.confirmPasswordReset
  }
}
