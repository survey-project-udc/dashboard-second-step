// main.js
import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
let vueApp;

  if (!vueApp) {
    vueApp = createApp(App).use(router).mount('#app');
  }
