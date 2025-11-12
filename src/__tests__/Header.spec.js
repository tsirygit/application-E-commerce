// tests/Header.spec.js
import { mount } from "@vue/test-utils";
import { describe, it, expect, beforeEach } from "vitest";
import { createRouter, createWebHistory } from "vue-router";
import Header from "@/components/Header.vue";

const testRoutes = [
  { path: "/", component: Header },
  { path: "/all-products", component: { template: "<div>Produits</div>" } },
];

describe("Header component (unit test)", () => {
  let router;

  beforeEach(async () => {
    router = createRouter({
      history: createWebHistory(),
      routes: testRoutes,
    });
    router.push("/");
    await router.isReady();
  });

  it("renders welcome message, info, infoPlus and button", async () => {
    const wrapper = mount(Header, {
      global: { plugins: [router] },
    });

    // Vérifie le titre principal
    const h1 = wrapper.find("h1");
    expect(h1.exists()).toBe(true);
    expect(h1.text()).toBe("Bienvenue sur notre Boutique en ligne");

    // Vérifie le sous-titre
    const h3 = wrapper.find("h3");
    expect(h3.exists()).toBe(true);
    expect(h3.text()).toBe("Prix imbattables sur vos produits préférés");

    // Vérifie le texte complémentaire
    const span = wrapper.find("span");
    expect(span.exists()).toBe(true);
    expect(span.text()).toBe("Achetez plus pour moins cher,");

    // Vérifie le bouton
    const button = wrapper.find("button");
    expect(button.exists()).toBe(true);
    expect(button.text()).toBe("Commencer à Achetez");

    // Vérifie que le bouton est bien dans un RouterLink vers /all-products
    const routerLink = wrapper.findComponent({ name: "RouterLink" });
    expect(routerLink.props("to")).toBe("/all-products");
  });
});
