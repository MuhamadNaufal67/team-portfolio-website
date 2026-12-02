import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import PageHero from '@/components/PageHero.vue'

describe('PageHero', () => {
  it('menampilkan eyebrow, judul h1, dan lead', () => {
    const wrapper = mount(PageHero, {
      props: { eyebrow: 'CONTACT', title: 'Mari ngobrol.', lead: 'Hubungi kami.' },
    })
    expect(wrapper.get('.eyebrow').text()).toBe('CONTACT')
    expect(wrapper.get('h1').text()).toBe('Mari ngobrol.')
    expect(wrapper.text()).toContain('Hubungi kami.')
  })

  it('tidak merender eyebrow, lead, atau area aksi bila tidak diisi', () => {
    const wrapper = mount(PageHero, { props: { title: 'Judul' } })
    expect(wrapper.find('.eyebrow').exists()).toBe(false)
    expect(wrapper.find('.page-hero__lead').exists()).toBe(false)
    expect(wrapper.find('.page-hero__actions').exists()).toBe(false)
  })

  it('merender slot sebagai area aksi', () => {
    const wrapper = mount(PageHero, {
      props: { title: 'Judul' },
      slots: { default: '<a href="/">Kembali</a>' },
    })
    expect(wrapper.get('.page-hero__actions a').text()).toBe('Kembali')
  })
})
