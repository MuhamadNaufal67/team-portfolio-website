import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import Navbar from '@/components/Navbar.vue'
import { site } from '@/config/site'

const Stub = { template: '<div />' }

function makeRouter() {
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: Stub },
      { path: '/about', component: Stub },
      { path: '/projects', component: Stub },
      { path: '/projects/:id', component: Stub },
      { path: '/contact', component: Stub },
    ],
  })
}

async function mountAt(path) {
  const router = makeRouter()
  router.push(path)
  await router.isReady()
  const wrapper = mount(Navbar, { global: { plugins: [router] } })
  return { wrapper, router }
}

function navLink(wrapper, label) {
  return wrapper.findAll('.navbar__link').find((a) => a.text() === label)
}

function activeLabels(wrapper) {
  return wrapper.findAll('.navbar__link.is-active').map((a) => a.text())
}

describe('Navbar', () => {
  let wrapper, router

  beforeEach(async () => {
    ;({ wrapper, router } = await mountAt('/'))
  })

  describe('struktur', () => {
    it('brand berisi logo SVG dekoratif dan nama tim, menaut ke Home', () => {
      const brand = wrapper.get('.navbar__brand')
      expect(brand.attributes('href')).toBe('/')
      expect(brand.get('svg').attributes('aria-hidden')).toBe('true')
      expect(brand.findAll('circle')).toHaveLength(2)
      expect(brand.text()).toBe(site.teamName)
    })

    it('menampilkan empat link navigasi', () => {
      const links = wrapper.findAll('.navbar__link')
      expect(links.map((a) => a.text())).toEqual(['Home', 'About Team', 'Projects', 'Contact'])
      expect(links.map((a) => a.attributes('href'))).toEqual(['/', '/about', '/projects', '/contact'])
    })

    it('CTA "Hubungi kami" ada di dalam menu dan menaut ke /contact', () => {
      const cta = wrapper.get('#navbar-menu .navbar__cta')
      expect(cta.text()).toContain('Hubungi kami')
      expect(cta.attributes('href')).toBe('/contact')
      expect(cta.get('svg').attributes('aria-hidden')).toBe('true')
    })
  })

  describe('status aktif dari path', () => {
    it('hanya Home yang aktif di "/"', () => {
      expect(activeLabels(wrapper)).toEqual(['Home'])
      expect(navLink(wrapper, 'Home').attributes('aria-current')).toBe('page')
    })

    it('Projects tetap aktif di "/projects/3" dan Home tidak', async () => {
      ;({ wrapper } = await mountAt('/projects/3'))
      expect(activeLabels(wrapper)).toEqual(['Projects'])
      expect(navLink(wrapper, 'Home').attributes('aria-current')).toBeUndefined()
    })

    it('status aktif ikut berpindah saat route berubah', async () => {
      await router.push('/contact')
      await wrapper.vm.$nextTick()
      expect(activeLabels(wrapper)).toEqual(['Contact'])
    })
  })

  describe('menu mobile', () => {
    it('tombol menu mengubah aria-expanded, label, dan kelas is-open pada pill', async () => {
      const toggle = wrapper.get('button[aria-controls="navbar-menu"]')
      const pill = wrapper.get('nav.navbar')
      expect(toggle.attributes('aria-expanded')).toBe('false')
      expect(toggle.text()).toBe('Buka menu')
      expect(pill.classes()).not.toContain('is-open')

      await toggle.trigger('click')
      expect(toggle.attributes('aria-expanded')).toBe('true')
      expect(toggle.text()).toBe('Tutup menu')
      expect(pill.classes()).toContain('is-open')

      await toggle.trigger('click')
      expect(toggle.attributes('aria-expanded')).toBe('false')
      expect(pill.classes()).not.toContain('is-open')
    })

    it('menu menutup sendiri setelah router.push', async () => {
      const toggle = wrapper.get('button[aria-controls="navbar-menu"]')
      await toggle.trigger('click')
      expect(toggle.attributes('aria-expanded')).toBe('true')

      await router.push('/about')
      await wrapper.vm.$nextTick()
      expect(toggle.attributes('aria-expanded')).toBe('false')
    })

    it('tombol Escape menutup menu', async () => {
      const toggle = wrapper.get('button[aria-controls="navbar-menu"]')
      await toggle.trigger('click')
      await wrapper.get('header').trigger('keydown', { key: 'Escape' })
      expect(toggle.attributes('aria-expanded')).toBe('false')
    })
  })
})
