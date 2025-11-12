<template>
  <NavbarLayoutDefault />
  <div>
    <div v-if="Cart.length === 0" class="text-red-500 text-lg font-bold">
      Votre panier est vide!
    </div>

    <div v-else>
      <div v-for="item in Cart" :key="item.id">
        <div class="mx-auto px-2 py-4 w-96 border shadow flex flex-row">
          <div class="grid grid-cols-1">
            <div class="flex flex-row gap-4">
              <img :src="item.images[0]" alt="" class="w-20 h-20" />
              <span class="text-balance font-semibold text-[15px]">{{ item.title }}</span>
              <p class="text-gray-700 font-bold text-right">{{ item.price }}$</p>
            </div>
            <p class="text-gray-700 font-bold text-center mb-4">Quantité : {{ item.quantity }}</p>

            <div class="flex justify-center gap-4">
              <svg
                @click="IncreaseQuantity(item)"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
              >
                <path
                  fill="green"
                  d="M12.75 7.75a.75.75 0 0 0-1.5 0v3.5h-3.5a.75.75 0 0 0 0 1.5h3.5v3.5a.75.75 0 0 0 1.5 0v-3.5h3.5a.75.75 0 0 0 0-1.5h-3.5z"
                />
                <path
                  fill="green"
                  d="M12 1c6.075 0 11 4.925 11 11s-4.925 11-11 11S1 18.075 1 12S5.925 1 12 1M2.5 12a9.5 9.5 0 0 0 9.5 9.5a9.5 9.5 0 0 0 9.5-9.5A9.5 9.5 0 0 0 12 2.5A9.5 9.5 0 0 0 2.5 12"
                />
              </svg>
              <svg
                @click="DecreaseQuantity(item)"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
              >
                <g fill="red">
                  <path d="M8 11a1 1 0 1 0 0 2h8a1 1 0 1 0 0-2z" />
                  <path
                    fill-rule="evenodd"
                    d="M23 12c0 6.075-4.925 11-11 11S1 18.075 1 12S5.925 1 12 1s11 4.925 11 11m-2 0a9 9 0 1 1-18 0a9 9 0 0 1 18 0"
                    clip-rule="evenodd"
                  />
                </g>
              </svg>

              <svg
                @click="DeleteItem(item)"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
              >
                <path
                  fill="red"
                  d="M14 5a2 2 0 1 0-4 0zM8.5 5a3.5 3.5 0 1 1 7 0h5.75a.75.75 0 0 1 0 1.5h-1.32l-.502 5.195A6.5 6.5 0 0 0 11.81 22H8.975a3.75 3.75 0 0 1-3.733-3.389L4.07 6.5H2.75a.75.75 0 0 1 0-1.5zM22 17.5a5.5 5.5 0 1 1-11 0a5.5 5.5 0 0 1 11 0m-7.146-2.354a.5.5 0 0 0-.708.708l1.647 1.646l-1.647 1.646a.5.5 0 0 0 .708.708l1.646-1.647l1.646 1.647a.5.5 0 0 0 .708-.708L17.207 17.5l1.647-1.646a.5.5 0 0 0-.708-.708L16.5 16.793z"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div class="mx-auto px-2 py-4 w-96 border shadow mt-4">
        <div class="flex justify-between">
          <RouterLink to="transaction">
            <button class="bg-blue-600 p-2 text-white hover:bg-black cursor-pointer">
              Passer à la caisse
            </button>
          </RouterLink>
          <p>
            Prix Total:
            <strong class="text-lg font-bold text-gray-700 ml-4">{{ totalPrice }}$</strong>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import NavbarLayoutDefault from "@/layouts/NavbarLayoutDefault.vue";

import { ref, onMounted, computed } from "vue";

const Cart = ref([]);

onMounted(() => {
  let storedCart = JSON.parse(localStorage.getItem("cart"));

  if (storedCart) {
    Cart.value = storedCart;
  }
  console.log(storedCart);
});

const updatedCart = () => {
  localStorage.setItem("cart", JSON.stringify(Cart.value));
};

const IncreaseQuantity = (item) => {
  const quantityItem = Cart.value.find((quantityItem) => quantityItem.id === item.id);

  if (quantityItem) {
    if (typeof quantityItem.quantity !== "number") {
      quantityItem.quantity = 1;
    } else {
      quantityItem.quantity++;
    }

    updatedCart();

    console.log("Quantité mise à jour :", quantityItem);
  }
};

const DecreaseQuantity = (item) => {
  const quantityItem = Cart.value.find((quantityItem) => quantityItem.id === item.id);

  if (quantityItem) {
    if (typeof quantityItem.quantity !== "number") {
      quantityItem.quantity = 1;
    }

    if (quantityItem.quantity > 1) {
      quantityItem.quantity--;
    } else {
      DeleteItem(item);
    }

    updatedCart();

    console.log("Quantité mise à jour :", quantityItem);
  }
};

const DeleteItem = (item) => {
  const itemIndex = Cart.value.findIndex((quantityItem) => quantityItem.id === item.id);
  if (itemIndex !== -1) {
    Cart.value.splice(itemIndex, 1);
    localStorage.setItem("cart", JSON.stringify(Cart.value));
    console.log("Produit supprimé :", item);
  }
};

const totalPrice = computed(() => {
  const total = Cart.value.reduce((quantityTotal, item) => {
    return quantityTotal + item.price * item.quantity;
  }, 0);

  return total;
});
</script>
