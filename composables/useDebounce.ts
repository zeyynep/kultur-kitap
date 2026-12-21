/** Bir ref'in değerini gecikmeli olarak yansıtır (arama kutusu için) */
export function useDebounce<T>(source: Ref<T>, delay = 300): Ref<T> {
  const debounced = ref(source.value) as Ref<T>
  let timer: ReturnType<typeof setTimeout> | null = null
  watch(source, (v) => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      debounced.value = v
    }, delay)
  })
  onScopeDispose(() => {
    if (timer) clearTimeout(timer)
  })
  return debounced
}

/** Fonksiyonu gecikmeli çağıran sarmalayıcı */
export function useDebounceFn<A extends unknown[]>(fn: (...args: A) => void, delay = 300): (...args: A) => void {
  let timer: ReturnType<typeof setTimeout> | null = null
  onScopeDispose(() => {
    if (timer) clearTimeout(timer)
  })
  return (...args: A) => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}
