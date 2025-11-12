import Notification from "@/composables/animation/Notification.vue";
import { mount } from "@vue/test-utils";
import { describe, it, expect } from "vitest";

describe("Notification", () => {

    it('test de fonctionnement de notifcation', async() => {

     const wrapper = mount(Notification, {
         slots: {
            default: "Contenu du slot"
         },
     })

     expect(wrapper.html()).toContain("Contenu du slot");
    });
})