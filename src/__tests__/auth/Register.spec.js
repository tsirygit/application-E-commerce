import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import Register from '@/components/auth/Register.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [{ path: '/', component: { template: '<div>Login</div>' } }]
})

beforeEach(() => {
  vi.resetAllMocks()
})

describe('Register.vue', () => {
  it('affiche les erreurs si les champs sont vides', async () => {
    const wrapper = mount(Register, {
      global: {
        plugins: [router]
      }
    })

    await wrapper.find('form').trigger('submit.prevent')

    expect(wrapper.html()).toContain('Nom est obligatoire')
    expect(wrapper.html()).toContain('Email est obligatoire')
    expect(wrapper.html()).toContain('Mot de passe obligatoire')
    expect(wrapper.html()).toContain('Avatar est obligatoire')
  })

  it('envoie les données si le formulaire est valide', async () => {
    const mockUpload = vi.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve({ location: 'https://fake-avatar.com/avatar.png' }),
        ok: true
      })
    )

    const mockCreateUser = vi.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve({ id: 1, name: 'Test User' }),
        ok: true
      })
    )

    global.fetch = vi.fn()
      .mockImplementationOnce(mockUpload)
      .mockImplementationOnce(mockCreateUser)

    const wrapper = mount(Register, {
      global: {
        plugins: [router]
      }
    })

    await wrapper.find('#name').setValue('Jean Dupont')
    await wrapper.find('#email').setValue('jean@example.com')
    await wrapper.find('#password').setValue('12345678')

    // Simule un fichier avatar
    const fileInput = wrapper.findComponent({ name: 'InputFile' })
    fileInput.vm.$emit('update:modelValue', new File(['avatar'], 'avatar.png', { type: 'image/png' }))

    await wrapper.find('form').trigger('submit.prevent')

    expect(global.fetch).toHaveBeenCalledTimes(2)
    expect(global.fetch.mock.calls[0][0]).toContain('/files/upload')
    expect(global.fetch.mock.calls[1][0]).toContain('/users')
  })
})
