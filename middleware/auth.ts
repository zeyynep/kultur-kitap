/** Giriş yapmamış kullanıcıları giriş sayfasına yönlendirir (dönüş adresi korunur) */
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.init()
  if (!auth.isLoggedIn) {
    return navigateTo({ path: '/uyelik/giris', query: { redirect: to.fullPath } })
  }
})
