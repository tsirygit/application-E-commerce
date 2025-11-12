<template>
  <NavbarLayoutDefault />

  <div class="mx-10 mt-10">
    <div v-if="isLoading">
      <p class="text-center font-bold text-lg text-gray-600">chargement de produit....</p>
    </div>
    <div v-else-if="isMessageError">
      <span class="text-red-600 font-bold text-xl">{{ isMessageError }}</span>
    </div>
    <div v-else>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div v-for="item in products" :key="item.id" class="p-4 py-6 border rounded shadow">
          <p class="text-gray-600 font-bold text-right">{{ item.price }}$</p>
          <span class="text-center text-blue-600 font-semibold block mb-2">{{ item.title }}</span>
          <img
            :src="item.images[0]"
            alt="Image du produit"
            class="w-full h-auto object-cover hover:scale-105"
          />
          <div class="mt-2 flex justify-center gap-4">
            <RouterLink :to="`/produit/${item.id}`">
              <button class="bg-green-700 text-white p-2 font-semibold cursor-pointer">
                voir detail
              </button>
            </RouterLink>

            <button
              @click="handleAddtoCart(item)"
              class="bg-gray-700 text-white p-2 font-semibold cursor-pointer"
            >
              ajouter au panier
            </button>
          </div>
        </div>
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

import { ref, onMounted } from "vue";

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

const products = ref([]);

const isMessageError = ref(null);

const isLoading = ref(true);

onMounted(async () => {
  try {
    const categoriesRes = await fetch("https://api.escuelajs.co/api/v1/categories");

    const categories = await categoriesRes.json();

    console.log(categories);

    const EletronicsCategory = categories.find((cat) => cat.name === "Electronics");

    if (!EletronicsCategory) {
      isMessageError.value = "aucun produit trouvé dans le categories electronique";

      return;
    }

    const response = await fetch(
      `https://api.escuelajs.co/api/v1/categories/${EletronicsCategory.id}/products`
    );

    const data = await response.json();

    products.value = data;
  } catch (error) {
    isMessageError.value = " impossible de charger le produit Elétronique";

    console.log(error);
  } finally {
    isLoading.value = false;
  }
});
</script>
