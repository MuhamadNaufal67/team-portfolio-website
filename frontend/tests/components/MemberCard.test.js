import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import MemberCard from '@/components/MemberCard.vue'
import { members } from '@/data/members'

const Stub = { template: '<div />' }

async function mountCard(member) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: Stub },
      { path: '/about', component: Stub },
    ],
  })
  router.push('/')
  await router.isReady()
  return mount(MemberCard, { props: { member }, global: { plugins: [router] } })
}

describe('MemberCard', () => {
  it('menampilkan nomor sebagai pil di foto dan nomor terbalik di pojok (dekoratif)', async () => {
    const wrapper = await mountCard(members[4])
    expect(wrapper.get('.member-card__photo .member-card__number').text()).toBe('05')
    const corner = wrapper.get('.member-card__corner')
    expect(corner.text()).toBe('05')
    expect(corner.attributes('aria-hidden')).toBe('true')
  })

  it('menampilkan kata peran, nama, dan tag, lalu menautkan ke /about', async () => {
    const wrapper = await mountCard(members[2])
    expect(wrapper.get('.member-card__role').text()).toBe('SHOWCASE')
    expect(wrapper.get('.member-card__name').text()).toBe('Damara')
    expect(wrapper.get('.member-card__tag').text()).toBe('Komponen UI')
    expect(wrapper.get('a').attributes('href')).toBe('/about')
  })

  it('meneruskan warna anggota sebagai CSS variable', async () => {
    const wrapper = await mountCard(members[0])
    const style = wrapper.get('a').attributes('style')
    expect(style).toContain('--photo-tint: #f4dfa8')
    expect(style).toContain('--dot-color: #e9b44c')
  })

  it('menampilkan placeholder [Foto] dan tanpa <img> bila photo null', async () => {
    const wrapper = await mountCard({ ...members[0], photo: null })
    expect(wrapper.get('.member-card__placeholder').text()).toContain('[Foto]')
    expect(wrapper.find('img').exists()).toBe(false)
  })

  it('menampilkan <img> dengan alt "Foto {nama}" bila photo diisi', async () => {
    const wrapper = await mountCard({ ...members[2], photo: '/images/damara.jpg' })
    const img = wrapper.get('img')
    expect(img.attributes('alt')).toBe('Foto Damara')
    expect(img.attributes('src')).toBe('/images/damara.jpg')
    expect(wrapper.find('.member-card__placeholder').exists()).toBe(false)
    // Nomor tetap tampil di atas foto asli.
    expect(wrapper.get('.member-card__photo .member-card__number').text()).toBe('03')
  })
})
