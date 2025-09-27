<template>
  <div v-if="loading" class="loading-screen">
    <p>Cargando...</p>
  </div>
  <div v-else>
    <nav v-if="isAuthenticated">
      <AppNavigation :user="user" :userInfo="userInfo"/>
    </nav>
    <router-view :user="user" :userInfo="userInfo"/>

    <div class="notification-container" v-if="isAuthenticated && showWarning">
      <div class="notification is-danger">
        <button class="delete" @click="showWarning = false"></button>
        Tu sesión se cerrará en menos de un minuto por inactividad. Mueve el ratón o presiona cualquier tecla para mantener la sesión.
      </div>
    </div>
  </div>
</template>

<script>
import AppNavigation from './components/layout/AppNavigation.vue';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, collection, query, where, getDocs } from 'firebase/firestore';
import inactiveMixin from './views/Auth/inactiveMixin.js';

export default {
  components: {
    AppNavigation,
  },
  mixins: [inactiveMixin],
  data() {
    return {
      loading: true,
      isAuthenticated: false,
      user: null,
      userInfo: null
    };
  },
  methods: {
    async fetchUserInfo(user) {
      const db = getFirestore();
      const q = query(collection(db, 'usuarios'), where('uid', '==', user.uid));
      try {
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
          const userDoc = querySnapshot.docs[0];
          this.userInfo = {
            id: userDoc.id,
            ...userDoc.data()
          };
        } else {
          this.userInfo = null;
        }
      } catch (error) {
        this.userInfo = null;
      }
    }
  },
  created() {
    const auth = getAuth();
    onAuthStateChanged(auth, async (user) => {
      this.loading = true;
      if (user) {
        this.user = user;
        this.isAuthenticated = true;
        this.isAuthenticated = true;
        await this.fetchUserInfo(user);
      } else {
        this.user = null;
        this.userInfo = null;
        this.isAuthenticated = false;
        this.isAuthenticated = false;
      }
      this.loading = false;
    });
  }
};
</script>

<style lang="scss">
  @import './scss/AppStyle.scss';

  .loading-screen {
    display: flex;
    justify-content: center;
    align-items: center;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5); 
    z-index: 9999; 
  }
  .loading-screen p {
    color: white; 
    font-size: 24px;
  }

  .notification-container {
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 1000;
    width: 300px;
    transition: all 0.5s ease-in-out;
    opacity: 0;
    transform: translateX(100%);
  }
  .notification-container[v-cloak] {
    opacity: 1;
    transform: translateX(0);
  }

  .notification-container {
    animation: slideIn 0.5s forwards;
  }

  .notification.is-danger {
    background-color: #ff3860;
    color: white;
  }

  .notification.is-danger .delete {
    color: white;
  }
</style>
