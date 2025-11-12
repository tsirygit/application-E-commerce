import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createWebHistory } from 'vue-router'
import App from '@/App.vue'

// Composant fictif pour la route
const Dummy = {
  template: '<div>composant principal</div>'
}

// Configuration du router
const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Dummy }
  ]
})

describe('App.vue', () => {
  it('affiche le composant principal via RouterView', async () => {
    router.push('/')
    await router.isReady()

    const wrapper = mount(App, {
      global: {
        plugins: [router]
      }
    })

    expect(wrapper.html()).toContain('composant principal')
  })
})
