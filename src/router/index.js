import { createRouter, createWebHashHistory } from 'vue-router';
import perfilUsuario from '../views/usuarios/perfilUsuario.vue';
import AppLogin from '../views/Auth/AppLogin.vue';
import AppRegister from '../views/Auth/AppRegister.vue';
import AppUsuarios from '../views/usuarios/AppUsuarios.vue';
import AppInformes from '../views/informes/AppInformes.vue';
import inicioDashboard from '@/components/inicioDashboard/inicioDashboard.vue';
import SurveyForm from '../views/form/SurveyForm.vue';
import { getAuth } from 'firebase/auth';
import AppAnalisis from '@/views/analisis/AppAnalisis.vue';

const routes = [
  { path: '/', name: 'home', component: perfilUsuario },
  { path: '/inicio', name: 'inicio', component: inicioDashboard, meta: { requiresAuth: true }  },
  { path: '/login', name: 'login', component: AppLogin },
  { path: '/register', name: 'register', component: AppRegister },
  { path: '/usuarios', name: 'usuarios', component: AppUsuarios, meta: { requiresAuth: true } },
  { path: '/analisis', name: 'analisis', component: AppAnalisis, meta: { requiresAuth: true } },
  { path: '/informes', name: 'informes', component: AppInformes, meta: { requiresAuth: true } },
  { path: '/form', name: 'form', component: SurveyForm, meta: { requiresAuth: true } },
  { path: '/perfil', name: 'perfil', component: perfilUsuario, meta: { requiresAuth: true } },
  { path: '/:catchAll(.*)', redirect: '/inicio' }
];

const router = createRouter({
  history: createWebHashHistory(),
  routes
});

router.beforeEach((to, from, next) => {
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth);
  const user = getAuth().currentUser;

  if (requiresAuth && !user) {
    next({ name: 'login' });
  } else {
    next();
  }
});

export default router;
