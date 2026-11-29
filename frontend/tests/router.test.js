import { describe, it, expect } from 'vitest'
import { router } from '@/router'

describe('router', () => {
  it.each([
    ['/', 'home'],
    ['/about', 'about'],
    ['/projects', 'projects'],
    ['/projects/3', 'project-detail'],
    ['/contact', 'contact'],
    ['/tidak-ada', 'not-found'],
  ])('path %s mengarah ke route %s', (path, name) => {
    expect(router.resolve(path).name).toBe(name)
  })

  it('mengirim :id ke Project Detail sebagai param', () => {
    expect(router.resolve('/projects/7').params.id).toBe('7')
  })
})
