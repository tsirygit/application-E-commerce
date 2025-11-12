import Login from "@/components/auth/Login.vue";
import Register from "@/components/auth/Register.vue";
import Homepage from "@/components/Homepage.vue";
import Chaussure from "@/components/products/Chaussure.vue";
import Electronique from "@/components/products/Electronique.vue";
import Furniture from "@/components/products/Furniture.vue";
import ListProducts from "@/components/products/ListProducts.vue";
import ProductDetail from "@/components/products/ProductDetail.vue";
import Vetement from "@/components/products/Vetement.vue";
import ShoppingCart from "@/components/ShoppingCart/ShoppingCart.vue";
import Transaction from "@/components/Transaction.vue";
import { createRouter, createWebHistory } from "vue-router";

const routes = [
  { path: "/", component: Login },

  {
    path: "/register",
    component: Register,
  },
  {
    path: "/homepage",
    component: Homepage,

    meta: { requiresAuth: true },
  },
  {
    path: "/vetement",
    component: Vetement,

    meta: { requiresAuth: true },
  },

  {
    path: "/chaussure",
    component: Chaussure,

    meta: { requiresAuth: true },
  },

  {
    path: "/electronique",
    component: Electronique,

    meta: { requiresAuth: true },
  },

  {
    path: "/furniture",
    component: Furniture,

    meta: { requiresAuth: true },
  },
  {
    path: "/produit/:id",
    component: ProductDetail,
    props: true,

    meta: { requiresAuth: true },
  },

  {
    path: "/all-products",
    component: ListProducts,

    meta: { requiresAuth: true },
  },

  {
    path: "/shopping-cart",
    component: ShoppingCart,

    meta: { requiresAuth: true },
  },

  {
    path: "/transaction",
    component: Transaction,

    meta: { requiresAuth: true },
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

function isLoggedIn() {
  const tokenUser = localStorage.getItem("token");
  return !!tokenUser;
}

router.beforeEach((to, from) => {
  if (to.meta.requiresAuth && !isLoggedIn()) {
    return {
      path: "/",
      query: { redirect: to.fullPath },
    };
  }
  return true;
});

export default router;

export { routes };
