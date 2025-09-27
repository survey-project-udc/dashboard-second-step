<template>
  <nav class="navbar is-dark" role="navigation" aria-label="main navigation">
    <div class="navbar-brand">
        <router-link class="navbar-item" to="/inicio" @click="closeMenu">
          <img src="@/assets/logo1.png" alt="Logo">
        </router-link>
        <a class="navbar-burger" :class="{ 'is-active': isOpen, 'is-hidden-desktop': true }" @click.prevent="toggleMenu" 
           style="display: flex; align-items: center;" aria-label="menu" aria-expanded="false">
          <img src="@/assets/icons/responsive-icon.png" alt="Menu Icon" style="width: 24px; margin-right: 2px;">
        </a>
      </div>

    <div id="navbarBasicExample" class="navbar-menu" :class="{ 'is-active': isOpen }">
      <div class="navbar-end">
        <div class="navbar-item navbar-icons">
          <router-link v-if="userInfo && (userInfo.rol === 'Administrador' || userInfo.rol === 'Responsable')"
            class="navbar-item custom-item" to="/form" @click="closeMenu">
            <img src="@/assets/icons/visita-icon.png" alt="Visitas Icon">
            <span>Formulario</span>
          </router-link>
          <router-link v-if="userInfo && (userInfo.rol === 'Administrador' || userInfo.rol === 'Agronomo' || userInfo.rol === 'Responsable' || userInfo.rol === 'Agricultor')"
            class="navbar-item custom-item" to="/informes" @click="closeMenu">
            <img src="@/assets/icons/visita-icon.png" alt="Visitas Icon">
            <span>Informes</span>
          </router-link>

          <router-link v-if="userInfo && (userInfo.rol === 'Administrador' || userInfo.rol === 'Agronomo' || userInfo.rol === 'Responsable')"
            class="navbar-item custom-item" to="/analisis" @click="closeMenu">
            <img src="@/assets/icons/plan-vuelo-icon.png" alt="Plan de vuelos Icon">
            <span>Analisis</span>
          </router-link>

          <router-link v-if="userInfo && (userInfo.rol === 'Administrador')"
            class="navbar-item custom-item" to="/usuarios" @click="closeMenu">
            <img src="@/assets/icons/usuarios-icon.png" alt="Usuarios Icon">
            <span>Usuarios</span>
          </router-link>

          <div class="navbar-item has-dropdown is-hoverable" v-if="user">
            <a class="navbar-link" @click="closeMenu" style="display: flex; align-items: center;">
              <img src="@/assets/icons/perfil-icon.png" alt="Usuarios Icon" style="width: 24px; margin-right: 8px;">
              <span>Perfil</span>
            </a>
            <div class="navbar-dropdown">
              <router-link class="navbar-item" to="/perfil" @click="closeMenu" style="display: flex; align-items: center;">
                <i class="fas fa-user" style="margin-right: 8px;"></i>
                <span>Ver perfil</span>
              </router-link>
              <a class="navbar-item is-selected" @click.prevent="logout" style="display: flex; align-items: center;">
                <img src="@/assets/icons/perfil-icon.png" alt="Usuarios Icon" style="width: 24px; margin-right: 8px;">
                <span>Cerrar sesión</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>


<script>
import { getAuth } from 'firebase/auth';

export default {
  props: {
    user: {
      type: Object,
      default: null
    },
    userInfo: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      isOpen: false
    };
  },
  methods: {
    toggleMenu() {
      this.isOpen = !this.isOpen;
    },
    closeMenu() {
      this.isOpen = false;
    },
    logout() {
      getAuth().signOut().then(() => {
        this.$router.push({ name: 'login' });
      });
    }
  }
};
</script>

<style>
nav.navbar {
  background-color: #8C61FF; 
  padding: 2px 100px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); 
}

.navbar-brand .title {
  font-family: 'Open Sans', sans-serif; 
  font-weight: 400;
  color: #F4EAD5; 
}

.navbar-item.custom-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 10px 15px;
  color: #D7E5E0; 
  font-size: 16px;
}

.navbar-item.custom-item img {
  width: 20px;
  height: 20px;
  margin-bottom: 4px;
}

.navbar-item.custom-item span {
  font-size: 14px;
}

@media (max-width: 768px) {
  .navbar-item.custom-item {
    flex-direction: row;
    justify-content: flex-start;
  }

  .navbar-item.custom-item img {
    margin-right: 10px; 
    margin-bottom: 0;
  }

  .navbar-item.custom-item span {
    margin-left: 8px;
  }
}

.navbar-item.custom-item:hover {
  background-color: #FF79CE;
  border-radius: 5px;
  transition: background-color 0.3s ease;
}

.navbar-item.custom-item:hover img {
  color: #FFFFFF; 
}

.navbar-item.custom-item:hover span {
  color: #FFFFFF;
}

.navbar-icons {
  display: flex;
  justify-content: space-between;
  align-items: center; 
}

@media (max-width: 768px) {
  .navbar-icons {
    flex-direction: column;
  }

  .navbar-item.custom-item {
    margin-bottom: 15px;
  }
}

</style>
