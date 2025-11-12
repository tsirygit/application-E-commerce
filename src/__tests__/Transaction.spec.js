import Transaction from "@/components/Transaction.vue";
import { mount } from "@vue/test-utils";
import { describe, it, expect, beforeEach, vi } from "vitest";

vi.mock("@/layouts/NavbarLayoutDefault.vue", () => ({
  default: { template: "<div>Mock Navbar</div>" },
}));

describe("Transaction", () => {
  beforeEach(() => {
    // Active les fake timers avant chaque test
    vi.useFakeTimers();
  });

  it("affiche le message après 3 secondes", async () => {
    const wrapper = mount(Transaction);

    // Au début, le message ne doit pas être visible
    expect(wrapper.find("h3").exists()).toBe(false);

    // Avance le temps de 3 secondes
    vi.advanceTimersByTime(3000);
    await wrapper.vm.$nextTick();

    // Maintenant, le message doit apparaître
    const h3 = wrapper.find("h3");
    expect(h3.exists()).toBe(true);
    expect(h3.text()).toBe("Votre paiement reçu avec succès!!");
  });
});
