/**
 * Yönetim paneli koruması. Bu yalnızca arayüz katmanıdır; asıl yetki kontrolü
 * Express API'de (requireAdmin) her istekte sunucu tarafında yapılır.
 */
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.init()
  if (!auth.isLoggedIn) return navigateTo({ path: '/uyelik/giris', query: { redirect: to.fullPath } })
  if (!auth.isAdmin) {
    return abortNavigation(createError({ statusCode: 403, statusMessage: 'Bu sayfaya erişim yetkiniz yok.' }))
  }
})
