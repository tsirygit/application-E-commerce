<template>
  <NavbarLayoutDefault />

  <div class="border shadow rounded p-4 mt-20 mx-auto size-1/2">
    <div v-if="product">
      <h1 class="text-center text-2xl">{{ product.title }}</h1>
      <p class="text-right text-lg font-bold text-gray-600 md:text-xl">{{ product.price }} $</p>
      <img :src="product.images[0]" alt="Image du produit" class="w-full h-auto object-cover" />
      <p class="text-balance text-center">{{ product.description }}</p>
      <div class="flex justify-center mt-4">
        <button
          @click="handleAddtoCart(item)"
          class="bg-gray-700 text-white p-2 font-semibold cursor-pointer w-72"
        >
          ajouter au panier
        </button>
      </div>
    </div>
  </div>
  <div class="fixed right-4 top-1/2 transform -translate-y-1/2 space-y-2 z-50">
    <Notification v-for="(notif, index) in notifications" :key="index">
      <div class="border shadow w-48 h-12 bg-green-500 p-2 flex items-center justify-center">
        <h3 class="text-center text-white font-semibold">
          {{ notif.message }}
        </h3>
      </div>
    </Notification>
  </div>
</template>

<script setup>
import NavbarLayoutDefault from "@/layouts/NavbarLayoutDefault.vue";

import { defineProps, onMounted, ref } from "vue";

import addToCart from "@/composables/utils/addToCart.js";

const notifications = ref([]);

const handleAddtoCart = (item) => {
  addToCart(item);

  const message = "ajouté au panier !";

  notifications.value.push({ message });

  setTimeout(() => {
    notifications.value.shift();
  }, 2000);
};

const props = defineProps({
  id: String,
});

const product = ref(null);
const isError = ref("");

const isMessageError = ref(null);

const isLoading = ref(true);

onMounted(async () => {
  try {
    const response = await fetch(`https://api.escuelajs.co/api/v1/products/${props.id}`);

    if (!response.ok) throw new Error("Produit introuvable");

    const data = await response.json();

    product.value = data;
  } catch (error) {
    isError.value = "produit introuvable";

    isMessageError.value = error;

    console.error("Erreur lors du chargement du produit :", error);
  } finally {
    isLoading.value = false;
  }
});
</script>
