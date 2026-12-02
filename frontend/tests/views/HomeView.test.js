import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import MemberCard from '@/components/MemberCard.vue'

const Stub = { template: '<div />' }

describe('HomeView', () => {
  it('merender enam kartu anggota', async () => {
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [
        { path: '/', component: Stub },
        { path: '/about', component: Stub },
      ],
    })
    router.push('/')
    await router.isReady()

    const wrapper = mount(HomeView, { global: { plugins: [router] } })

    expect(wrapper.findAllComponents(MemberCard)).toHaveLength(6)
    expect(wrapper.get('h1').text()).toBe('Portofolio Kelompok 7.')
  })
})
