/** Sepet boşsa ödeme sayfasına geçişi engeller */
export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return
  const cart = useCartStore()
  if (!cart.loaded) await cart.load()
  if (cart.isEmpty) {
    useToast().info('Sepetiniz boş. Ödeme adımına geçmek için sepetinize kitap ekleyin.')
    return navigateTo('/sepet')
  }
})
