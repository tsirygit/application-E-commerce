<template>
  <div class="flex min-h-screen items-center justify-center p-4">
    <div class="w-full max-w-sm rounded-lg bg-slate-900 p-8 shadow-lg">
      <h1 class="mb-4 text-center text-xl font-bold text-white md:text-2xl">
        Connecter à votre Compte
      </h1>
      <form class="w-full" @submit.prevent="login">
        <div v-for="item in inputs" :key="item.id" class="mb-3">
          <Input
            v-model="form[item.id]"
            :id="item.id"
            :label="item.label"
            :type="item.type"
            :placeholder="item.placeholder"
            :rows="item.rows"
            :error="errors[item.id]"
          />
        </div>
        <div class="mt-4 text-center">
          <button type="submit" class="w-64 bg-green-600 p-2 font-bold text-white cursor-pointer">
            se connecter
          </button>
        </div>
        <div class="mx-6 mt-4 text-center text-sm">
          <p class="text-green-400">Vous n'avez pas de compte ?</p>
          <RouterLink :to="'/register'" class="text-white hover:underline"
            >Créer un compte</RouterLink
          >
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
const router = useRouter();

import Input from "@/composables/UI/Input.vue";

const inputs = ref([
  {
    id: "email",
    label: "Email",
    type: "email",
    placeholder: "Entrez votre adresse email...",
    rows: undefined,
  },
  {
    id: "password",
    label: "Mot de passe",
    type: "password",
    placeholder: "Entrez votre mot de passe...",
    rows: undefined,
  },
]);

const form = ref({
  email: "",
  password: "",
});

const errors = ref({
  email: null,
  password: null,
});

const login = async () => {
  // Validation simple
  errors.value.email = !form.value.email ? "Email requis" : null;
  errors.value.password = !form.value.password ? "Mot de passe requis" : null;

  if (errors.value.email || errors.value.password) {
    return;
  }

  try {
    const response = await fetch("https://api.escuelajs.co/api/v1/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: form.value.email,
        password: form.value.password,
      }),
    });

    
    const data = await response.json();
    
    if (!response.ok) {
      // Affiche une erreur à l'utilisateur
      errors.value.email = "Email ou mot de passe incorrect";
      
      console.error("Erreur API :", data.message || "Erreur inconnue");
      return;
    }


    console.log("Token reçu :", data.access_token);

    localStorage.setItem("token", data.access_token);

    router.push("/homepage");
  } catch (error) {
    console.error("Erreur réseau :", error.message);
  }
};
</script>
