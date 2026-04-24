import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import MenuView from '../views/MenuView.vue';
import PanierView from '../views/PanierView.vue';

const AdminView = { template: '<div><h1>Gestion Commandes</h1></div>' };

const routes = [
  { path: '/', component: HomeView },
  { path: '/menu', component: MenuView },
  { path: '/panier', component: PanierView },
  { path: '/admin', component: AdminView }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;