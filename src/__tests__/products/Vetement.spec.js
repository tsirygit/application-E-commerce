import { mount, flushPromises } from '@vue/test-utils'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { createRouter, createWebHistory } from 'vue-router'
import Vetement from '@/components/products/Vetement.vue'

// 🧩 Mocks des dépendances
vi.mock('@/layouts/NavbarLayoutDefault.vue', () => ({
  default: { template: '<div>Navbar</div>' },
}))

vi.mock('@/composables/utils/addToCart.js', () => ({
  default: vi.fn(),
}))

// 🔗 Routes simulées
const testRoutes = [
  { path: '/', component: { template: '<div>Accueil</div>' } },
  { path: '/produit/:id', component: { template: '<div>Produit</div>' } },
]

describe('Vetement.vue', () => {
  let router

  beforeEach(async () => {
    vi.clearAllMocks()

    // ⚙️ Mock global de fetch par défaut
    global.fetch = vi.fn(() => Promise.resolve({ json: () => Promise.resolve([]) }))

    router = createRouter({
      history: createWebHistory(),
      routes: testRoutes,
    })
    router.push('/')
    await router.isReady()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  //Test 1 — Chargement initial
  it('affiche le message de chargement au début', async () => {
    const wrapper = mount(Vetement, {
      global: {
        plugins: [router],
        components: {
            Notification: { template: '<div><slot /></div>' },
          },
      },
    })
    expect(wrapper.text()).toContain('chargement de produit')
  })

  // 🧪 Test 2 — Gestion d’erreur de requête
  it('affiche un message d’erreur si la requête échoue', async () => {
    global.fetch = vi.fn(() => Promise.reject(new Error('Erreur réseau')))
    vi.spyOn(console, 'log').mockImplementation(() => {})

    const wrapper = mount(Vetement, {
      global: {
        plugins: [router],
        components: {
            Notification: { template: '<div><slot /></div>' },
          },
      },
    })
    await flushPromises()

    expect(wrapper.text()).toContain('Impossible de charger les produits.')
    console.log.mockRestore()
  })

  // 🧪 Test 3 — Affichage des produits
  it('affiche les produits une fois chargés', async () => {
    const mockCategories = [{ id: 1, name: 'Clothes' }]
    const mockProducts = [
      { id: 10, title: 'Clothes', price: 50, images: ['img.jpg'] },
    ]

    // Deux appels fetch successifs
    global.fetch
      .mockResolvedValueOnce({ json: () => Promise.resolve(mockCategories) })
      .mockResolvedValueOnce({ json: () => Promise.resolve(mockProducts) })

    const wrapper = mount(Vetement, {
      global: {
        plugins: [router],
        components: {
            Notification: { template: '<div><slot /></div>' },
          },
      },
    })
    await flushPromises()

    expect(wrapper.text()).toContain('Clothes')
    expect(wrapper.text()).toContain('50$')
  })

  // 🧪 Test 4 — Ajout au panier et notification
  it('ajoute au panier et affiche une notification', async () => {
    const mockCategories = [{ id: 1, name: 'Clothes' }]
    const mockProducts = [
      { id: 10, title: 'Clothes', price: 50, images: ['img.jpg'] },
    ]

    global.fetch
      .mockResolvedValueOnce({ json: () => Promise.resolve(mockCategories) })
      .mockResolvedValueOnce({ json: () => Promise.resolve(mockProducts) })

    const { default: addToCart } = await import('@/composables/utils/addToCart.js')

    const wrapper = mount(Vetement, {
      global: {
        plugins: [router],
        components: {
            Notification: { template: '<div><slot /></div>' },
          },
      },
    })
    await flushPromises()

    const addButton = wrapper.find('button.bg-gray-700')
    expect(addButton.exists()).toBe(true)

    await addButton.trigger('click')

    expect(addToCart).toHaveBeenCalledWith(mockProducts[0])
    expect(wrapper.text()).toContain('ajouté au panier !')
  })
})
