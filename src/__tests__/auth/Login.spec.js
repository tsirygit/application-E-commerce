import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import Login from '@/components/auth/Login.vue'
import { createRouter, createWebHistory } from 'vue-router'


// Mock du router
const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Login },
    { path: '/homepage', component: { template: '<div>Homepage</div>' } },
    { path: '/register', component: { template: '<div>Register</div>' } },
  ]

})

beforeEach(() => {
  vi.resetAllMocks()
})

describe('Login.vue', () => {
  it('affiche les erreurs si les champs sont vides', async () => {
    const wrapper = mount(Login, {
      global: {
        plugins: [router]
      }
    })

    await wrapper.find('form').trigger('submit.prevent')

    expect(wrapper.html()).toContain('Email requis')
    expect(wrapper.html()).toContain('Mot de passe requis')
  })

  it('envoie les données si les champs sont remplis', async () => {
    const mockFetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ access_token: 'fake-token' })
      })
    )
    global.fetch = mockFetch

    const wrapper = mount(Login, {
      global: {
        plugins: [router]
      }
    })

    await wrapper.find('#email').setValue('test@example.com')
    await wrapper.find('#password').setValue('12345678')
    await wrapper.find('form').trigger('submit.prevent')

    expect(mockFetch).toHaveBeenCalled()
    expect(mockFetch.mock.calls[0][0]).toBe('https://api.escuelajs.co/api/v1/auth/login')
  })

  it('affiche une erreur si l’API retourne une erreur', async () => {
    const mockFetch = vi.fn(() =>
      Promise.resolve({
        ok: false,
        json: () => Promise.resolve({ message: 'Invalid credentials' })
      })
    )
    global.fetch = mockFetch

    const wrapper = mount(Login, {
      global: {
        plugins: [router]
      }
    })

    await wrapper.find('#email').setValue('wrong@example.com')
    await wrapper.find('#password').setValue('badpassword')
    await wrapper.find('form').trigger('submit.prevent')

    expect(wrapper.html()).toContain('Email ou mot de passe incorrect')
  })
})
