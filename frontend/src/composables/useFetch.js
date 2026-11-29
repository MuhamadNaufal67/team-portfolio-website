import { computed, ref } from 'vue'

/**
 * Membungkus pemanggilan API menjadi state loading / error / data / isEmpty.
 *
 * @param {() => Promise<any>} fetcher fungsi yang mengembalikan Promise berisi data
 * @returns {{ data: import('vue').Ref, loading: import('vue').Ref<boolean>,
 *   error: import('vue').Ref<string|null>, isEmpty: import('vue').ComputedRef<boolean>,
 *   execute: () => Promise<void> }}
 */
export function useFetch(fetcher) {
  const data = ref(null)
  const loading = ref(false)
  const error = ref(null)

  const isEmpty = computed(
    () =>
      !loading.value &&
      !error.value &&
      data.value !== null &&
      Array.isArray(data.value) &&
      data.value.length === 0,
  )

  async function execute() {
    loading.value = true
    error.value = null
    try {
      data.value = await fetcher()
    } catch (err) {
      data.value = null
      error.value = err?.message ?? 'Terjadi kesalahan'
    } finally {
      loading.value = false
    }
  }

  return { data, loading, error, isEmpty, execute }
}
