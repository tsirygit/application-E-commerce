<script setup>
import { RouterLink } from "vue-router";
import { ref, computed } from "vue";
import { useRouter } from "vue-router";

const menuIsMobile = ref(false);

const openMenuIsmobile = () => {
  menuIsMobile.value = !menuIsMobile.value;
};

const router = useRouter();

const tokenUser = localStorage.getItem("token");

if (!tokenUser) {
  router.push("/");
}

function logout() {
  const confirmed = confirm("Voulez-vous vraiment vous déconnecter ?");
  if (confirmed) {
    localStorage.removeItem("token");
    router.push("/");
  }
}

const getCountCart = computed(() => {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  return cart.length;
});

</script>

<template>
  <nav class="bg-white border-gray-200 dark:bg-gray-900">
    <div class="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
      <button
        @click.prevent="openMenuIsmobile"
        type="button"
        class="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
      >
        <svg
          class="w-5 h-5"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 17 14"
        >
          <path
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M1 1h15M1 7h15M1 13h15"
          />
        </svg>
      </button>


      <div :class="['w-full md:w-auto', menuIsMobile ? 'block' : 'hidden', 'md:block']">
        <ul
          class="gap-y-4 md:gap-0 w-auto font-medium flex flex-col md:flex-row p-4 md:p-0 mt-4 md:mt-0 border border-gray-100 md:border-0 rounded-lg bg-gray-50 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700 md:space-x-8 rtl:space-x-reverse"
        >
          <li>
            <RouterLink
              to="/homepage"
              class=" cursor-pointer block py-2 px-3 text-black rounded-sm md:bg-transparent md:text-blue-700 md:p-0 dark:text-white md:dark:text-blue-500"
              >Homepage
            </RouterLink>
          </li>

          <li>
            <RouterLink
              to="/all-Products"
              class="cursor-pointer  block py-2 px-3 text-black rounded-sm md:bg-transparent md:text-blue-700 md:p-0 dark:text-white md:dark:text-blue-500"
              >Nos Produits
            </RouterLink>
          </li>

          <li>
            <RouterLink
              to="/vetement"
              class="cursor-pointer  block py-2 px-3 text-black rounded-sm md:bg-transparent md:text-blue-700 md:p-0 dark:text-white md:dark:text-blue-500"
              >Vêtement
            </RouterLink>
          </li>

          <li>
            <RouterLink
              to="/chaussure"
              class="cursor-pointer  block py-2 px-3 text-black rounded-sm md:bg-transparent md:text-blue-700 md:p-0 dark:text-white md:dark:text-blue-500"
              >Chaussure
            </RouterLink>
          </li>

          <li>
            <RouterLink
              to="/electronique"
              class=" cursor-pointer block py-2 px-3 text-black rounded-sm md:bg-transparent md:text-blue-700 md:p-0 dark:text-white md:dark:text-blue-500"
              >Elétronique
            </RouterLink>
          </li>

          <li>
            <RouterLink
              to="/furniture"
              class=" cursor-pointer block py-2 px-3 text-black rounded-sm md:bg-transparent md:text-blue-700 md:p-0 dark:text-white md:dark:text-blue-500"
              >Furniture
            </RouterLink>
          </li>
        </ul>
      </div>
      <div class="flex justify-between gap-4">
      <RouterLink to="/shopping-cart">
        <div class="flex flex-row cursor-pointer ">
          <p class="text-red-600">{{ getCountCart }}</p>
          <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24">
            <path
              fill="#000"
              d="M16 18a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2a2 2 0 0 1 2-2m0 1a1 1 0 0 0-1 1a1 1 0 0 0 1 1a1 1 0 0 0 1-1a1 1 0 0 0-1-1m-9-1a2 2 0 0 1 2 2a2 2 0 0 1-2 2a2 2 0 0 1-2-2a2 2 0 0 1 2-2m0 1a1 1 0 0 0-1 1a1 1 0 0 0 1 1a1 1 0 0 0 1-1a1 1 0 0 0-1-1M18 6H4.27l2.55 6H15c.33 0 .62-.16.8-.4l3-4c.13-.17.2-.38.2-.6a1 1 0 0 0-1-1m-3 7H6.87l-.77 1.56L6 15a1 1 0 0 0 1 1h11v1H7a2 2 0 0 1-2-2a2 2 0 0 1 .25-.97l.72-1.47L2.34 4H1V3h2l.85 2H18a2 2 0 0 1 2 2c0 .5-.17.92-.45 1.26l-2.91 3.89c-.36.51-.96.85-1.64.85"
            />
          </svg>
        </div>
      </RouterLink>
        <button @click.prevent="logout" class="bg-red-600 text-white font-bold p-3 cursor-pointer ">
          Deconnexion
        </button>
      </div>
    </div>
  </nav>
</template>
