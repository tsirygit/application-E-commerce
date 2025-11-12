<template>
  <div class="md:mt-20 mx-auto">
    <div v-for="item in infoBoutique" :key="item.id">
      <div class="text-balance text-center p-10">
        <h1 class="text-sky-600 font-bold text-[50px] md:text-5xl mb-2">
          {{ item.welcome }}
        </h1>
        <h3 class="font-semibold text-3xl md:text-4xl mb-4">{{ item.info }}</h3>
        <span class="text-xl md:text-2xl">{{ item.infoPlus }}</span>
      </div>
    </div>
    <div class="flex justify-center">
      <RouterLink to="/all-products">
        <button class="p-4 text-black font-bold hover:bg-black hover:text-white bg-yellow-300">
          Commencer à Achetez
        </button>
      </RouterLink>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const infoBoutique = ref([
  {
    welcome: "Bienvenue sur notre Boutique en ligne",
    info: "Prix imbattables sur vos produits préférés",
    infoPlus: "Achetez plus pour moins cher,",
  },
]);
</script>
