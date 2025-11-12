// tests/Navbar.spec.js
import { mount } from "@vue/test-utils";
import { describe, it, expect, beforeEach, vi } from "vitest";
import { createRouter, createWebHistory, RouterLink } from "vue-router";
import NavbarLayoutDefault from "@/layouts/NavbarLayoutDefault.vue";

describe("Navbar", () => {
  let router;

  beforeEach(async () => {
    // Fake timers pour confirm()
    vi.useFakeTimers();

    // Mock confirm pour contrôler la réponse
    vi.spyOn(window, "confirm").mockImplementation(() => true);

    // Création d’un router minimal
    router = createRouter({
      history: createWebHistory(),
      routes: [
        { path: "/", component: { template: "<div>Home</div>" } },
        { path: "/homepage", component: { template: "<div>Homepage</div>" } },
        { path: "/shopping-cart", component: { template: "<div>Cart</div>" } },
        { path: "/all-products", component: { template: "<div>ListProducts</div>" } },
        { path: "/chaussure", component: { template: "<div>Chaussure</div>" } },
        { path: "/furniture", component: { template: "<div>Furniture</div>" } },
        { path: "/vetement", component: { template: "<div>Vetement</div>" } },
        { path: "/electronique", component: { template: "<div>Electronique</div>" } },
      ],
    });

    router.push("/");
    await router.isReady();

    // Nettoyage du localStorage
    localStorage.clear();
  });

  it("toggle le menu mobile quand on clique sur le bouton", async () => {
    const wrapper = mount(NavbarLayoutDefault, {
      global: { plugins: [router] },
    });

    const button = wrapper.find("button");
    expect(wrapper.find("div.w-full").classes()).toContain("hidden");

    await button.trigger("click");
    expect(wrapper.find("div.w-full").classes()).toContain("block");
  });

  it("redirige vers / si pas de token", async () => {
    localStorage.removeItem("token");

    mount(NavbarLayoutDefault, {
      global: { plugins: [router] },
    });

    expect(router.currentRoute.value.path).toBe("/");
  });

  it("logout supprime le token et redirige", async () => {
    localStorage.setItem("token", "fake-token");

    const wrapper = mount(NavbarLayoutDefault, {
      global: { plugins: [router] },
    });

    const logoutBtn = wrapper.find("button.bg-red-600");
    await logoutBtn.trigger("click");

    expect(localStorage.getItem("token")).toBeNull();
    expect(router.currentRoute.value.path).toBe("/");
  });

  it("affiche le nombre d’articles du panier", async () => {
    localStorage.setItem("cart", JSON.stringify([{ id: 1 }, { id: 2 }]));

    const wrapper = mount(NavbarLayoutDefault, {
      global: { plugins: [router] },
    });

    const cartCount = wrapper.find("p.text-red-600");
    expect(cartCount.text()).toBe("2");
  });

  it("contient les bons RouterLink", () => {
    const wrapper = mount(NavbarLayoutDefault, {
      global: { plugins: [router] },
    });

    const links = wrapper.findAllComponents(RouterLink).map(l => l.props("to"));
    expect(links).toContain("/homepage");
    expect(links).toContain("/all-Products");
    expect(links).toContain("/shopping-cart");
    expect(links).toContain("/electronique");
    expect(links).toContain("/chaussure");
    expect(links).toContain("/furniture");
    expect(links).toContain("/vetement");
  });
});
