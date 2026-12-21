/** Kategori ağacı (yalnızca istemcide, ihtiyaç olduğunda yüklenir) */
export function useCategories() {
  const store = useCatalogStore()
  onMounted(() => {
    void store.fetchCategories()
  })
  return {
    categories: computed(() => store.categories),
    status: computed(() => store.status),
    reload: () => store.fetchCategories(true)
  }
}
