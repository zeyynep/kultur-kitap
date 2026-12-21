/** Giriş yapmış kullanıcıların giriş/kayıt sayfalarına girmesini engeller */
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.init()
  if (auth.isLoggedIn) {
    const redirect = typeof to.query.redirect === 'string' && to.query.redirect.startsWith('/') ? to.query.redirect : '/hesabim'
    return navigateTo(redirect)
  }
})
