<template>
  <div class="flex min-h-screen items-center justify-center p-4">
    <div class="w-full max-w-sm rounded-lg bg-slate-900 p-8 shadow-lg">
      <h1 class="mb-4 text-center text-xl font-bold text-white md:text-2xl">Créer un compte</h1>
      <form class="w-full" @submit.prevent="register">
   
        <InputFile v-model="avatar" :error="errors.avatar" />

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
            S'inscrire
          </button>
        </div>

        <div class="mx-6 mt-4 text-center text-sm">
          <p class="text-green-400">Vous avez déjà un compte ?</p>
          <RouterLink :to="'/'" class="text-white hover:underline"
            >Se connecter maintenant</RouterLink
          >
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import Input from "@/composables/UI/Input.vue";
import InputFile from "@/composables/UI/InputFile.vue";
import router from "@/router";

const inputs = ref([
  {
    id: "name",
    label: "Nom",
    type: "text",
    placeholder: "Entrez votre nom...",
    rows: undefined,
  },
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
  name: "",
  email: "",
  password: "",
});

const avatar = ref(null);

const errors = ref({
  name: null,
  email: null,
  password: null,
  avatar: null,
});

const register = async () => {
  errors.value.name = !form.value.name
    ? "Nom est obligatoire"
    : form.value.password.length < 5
    ? "le nom doit contenir aux 5 caractéres"
    : null;
  errors.value.email = !form.value.email ? "Email est obligatoire" : null;
  errors.value.password = !form.value.password
    ? "Mot de passe obligatoire"
    : form.value.password.length < 6
    ? "Le mot de passe doit contenir au moins 6 caractères"
    : null;

  errors.value.avatar = !avatar.value ? "Avatar est obligatoire" : null;

  if (Object.values(errors.value).some((e) => e)) return;

  try {
    
    const formData = new FormData();
    formData.append("file", avatar.value);

    const uploadResponse = await fetch("https://api.escuelajs.co/api/v1/files/upload", {
      method: "POST",
      body: formData,
    });

    const uploadData = await uploadResponse.json();
    const avatarUrl = uploadData.location;

    // Création de l'utilisateur
    const userResponse = await fetch("https://api.escuelajs.co/api/v1/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: form.value.name,
        email: form.value.email,
        password: form.value.password,
        avatar: avatarUrl,
      }),
    });

    const userData = await userResponse.json();

    if (userResponse.ok) {
      console.log("✅ Utilisateur créé :", userData);

      localStorage.setItem("userRegistered", JSON.stringify(userData));

      router.push("/");
    } else {
      console.error("❌ Erreur API :", userData.message || "Erreur inconnue");
    }
  } catch (error) {
    console.error("❌ Erreur réseau :", error.message);
  }
};
</script>
