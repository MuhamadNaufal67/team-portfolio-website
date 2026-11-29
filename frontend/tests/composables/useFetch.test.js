import { describe, it, expect, vi } from 'vitest'
import { useFetch } from '@/composables/useFetch'

describe('useFetch', () => {
  it('menampilkan loading lalu data saat request berhasil', async () => {
    const fetcher = vi.fn().mockResolvedValue([{ id: 1 }])
    const { data, loading, error, execute } = useFetch(fetcher)

    const pending = execute()
    expect(loading.value).toBe(true)

    await pending
    expect(loading.value).toBe(false)
    expect(data.value).toEqual([{ id: 1 }])
    expect(error.value).toBeNull()
  })

  it('mengisi error dan mengosongkan data saat request gagal', async () => {
    const fetcher = vi.fn().mockRejectedValue(new Error('Gagal memuat'))
    const { data, loading, error, execute } = useFetch(fetcher)

    await execute()

    expect(loading.value).toBe(false)
    expect(error.value).toBe('Gagal memuat')
    expect(data.value).toBeNull()
  })

  it('menandai isEmpty saat respons berupa array kosong', async () => {
    const fetcher = vi.fn().mockResolvedValue([])
    const { isEmpty, execute } = useFetch(fetcher)

    await execute()

    expect(isEmpty.value).toBe(true)
  })

  it('tidak menandai isEmpty sebelum request selesai atau saat error', async () => {
    const fetcher = vi.fn().mockRejectedValue(new Error('x'))
    const { isEmpty, execute } = useFetch(fetcher)

    expect(isEmpty.value).toBe(false)
    await execute()
    expect(isEmpty.value).toBe(false)
  })

  it('menghapus error lama saat execute dipanggil ulang (retry)', async () => {
    const fetcher = vi
      .fn()
      .mockRejectedValueOnce(new Error('gagal'))
      .mockResolvedValueOnce([{ id: 2 }])
    const { data, error, execute } = useFetch(fetcher)

    await execute()
    expect(error.value).toBe('gagal')

    await execute()
    expect(error.value).toBeNull()
    expect(data.value).toEqual([{ id: 2 }])
  })
})
