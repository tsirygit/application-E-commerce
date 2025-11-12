<template>
  <NavbarLayoutDefault />

  <transition name="fade">
    <div v-if="show" class="mx-auto mt-30 border shadow w-96 bg-pink-600 p-4">
      <h3 class="text-lg font-bold text-white text-center">{{ transaction }}</h3>
    </div>
  </transition>
</template>

<script setup>
import NavbarLayoutDefault from "@/layouts/NavbarLayoutDefault.vue";
import { ref, onMounted } from "vue";

const transaction = ref("Votre paiement reçu avec succès!!");
const show = ref(false);

onMounted(() => {
  setTimeout(() => {
    show.value = true;
  }, 3000);
});
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease, transform 0.5s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateX(-350px);
}
.fade-enter-to,
.fade-leave-from {
  opacity: 1;
  transform: translateX(100px);
}
</style>
