import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import AboutView from '@/views/AboutView.vue'
import ProjectShowcaseView from '@/views/ProjectShowcaseView.vue'
import ContactView from '@/views/ContactView.vue'
import ProjectDetailView from '@/views/ProjectDetailView.vue'
import NotFoundView from '@/views/NotFoundView.vue'
import PageHero from '@/components/PageHero.vue'

const Stub = { template: '<div />' }

async function mountView(component, props = {}) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: Stub },
      { path: '/projects', component: Stub },
    ],
  })
  router.push('/')
  await router.isReady()
  return mount(component, { props, global: { plugins: [router] } })
}

describe('halaman dalam', () => {
  it.each([
    ['About', AboutView, {}, 'SCRUM-62'],
    ['Projects', ProjectShowcaseView, {}, 'SCRUM-28, SCRUM-33'],
    ['Contact', ContactView, {}, 'SCRUM-37'],
    ['Project Detail', ProjectDetailView, { id: '3' }, 'SCRUM-22, SCRUM-66'],
  ])('%s memakai PageHero dan menyebut tiket yang benar', async (_, view, props, tickets) => {
    const wrapper = await mountView(view, props)
    expect(wrapper.findComponent(PageHero).exists()).toBe(true)
    expect(wrapper.findAll('h1')).toHaveLength(1)
    expect(wrapper.get('.placeholder-panel .eyebrow').text()).toBe(`Sedang disiapkan · ${tickets}`)
  })

  it('tidak ada lagi referensi SCRUM-26', async () => {
    for (const view of [AboutView, ContactView]) {
      const wrapper = await mountView(view)
      expect(wrapper.text()).not.toContain('SCRUM-26')
    }
  })

  it('NotFound memakai PageHero dengan tautan kembali ke Home', async () => {
    const wrapper = await mountView(NotFoundView)
    expect(wrapper.findComponent(PageHero).exists()).toBe(true)
    expect(wrapper.get('.page-hero__actions a').attributes('href')).toBe('/')
  })
})
