/** İstemci açılışında oturum, sepet ve okuma listesini yükler */
export default defineNuxtPlugin(() => {
  const auth = useAuthStore()
  const cart = useCartStore()
  const reading = useReadingListStore()
  const search = useSearchStore()
  search.loadHistory()
  void auth.init().then(async () => {
    await cart.load()
    if (auth.isLoggedIn) await reading.load()
  })
})
