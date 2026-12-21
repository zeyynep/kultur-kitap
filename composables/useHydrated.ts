/**
 * Bileşen istemcide monte edildikten sonra true olur.
 * Oturum/sepet gibi yalnızca istemcide bilinen durumların SSR çıktısıyla uyuşmazlık (hydration mismatch) yaratmasını önler.
 */
export function useHydrated() {
  const hydrated = ref(false)
  onMounted(() => {
    hydrated.value = true
  })
  return hydrated
}
