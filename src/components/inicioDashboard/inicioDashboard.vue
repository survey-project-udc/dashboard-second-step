<template>

  <!-- PRIMERA SECCION-->
  <div class="login-background">
    <div class="text-overlay">
      <h1> 
        Herramienta para analizar<br />
        tus proyectos  y mejorar<br />
        la experiencia de usuario
      </h1>
    </div>

    <div v-if="showArrow" class="scroll-arrow">
      <img src="@/assets/inicioDashboard/scroll-inicio-icon.png" style="width: 24px; margin-right: 8px;" />
    </div>
  </div>

  <!-- SEGUNDA SECCION-->


  <!-- Cuadrícula interna con 3 cuadros pequeños -->
  <div v-if="userInfo && (userInfo.rol === 'Administrador')" class="small-grid">
    <!-- Columna izquierda con subcuadrícula de 2x2 -->
    <div class="left-column">
      <!-- Primer cuadrito con imagen encima y texto debajo -->
      <div class="small-item" :style="{
        backgroundImage: `url(${require('@/assets/inicioDashboard/rectangulo2.png')})`
      }">
        <img src="@/assets/inicioDashboard/usuario-inicio-icon.png" alt="Imagen de usuarios" class="overlay-image" />
        <div class="item-text">Usuarios</div>

      </div>
      <div class="small-item" :style="{
        backgroundImage: `url(${require('@/assets/inicioDashboard/rectangulo.png')})`
      }">
        <router-link to="/usuarios" class="button-link-amarillo">
          Listado de usuarios
        </router-link>
      </div>

      <div class="small-item" :style="{
        backgroundImage: `url(${require('@/assets/inicioDashboard/rectangulo.png')})`
      }">
        <router-link to="/informes" class="button-link-amarillo">
          Informes
        </router-link>
      </div>

      <div class="small-item" :style="{
        backgroundImage: `url(${require('@/assets/inicioDashboard/rectangulo2.png')})`
      }">
        <img src="@/assets/inicioDashboard/equipo-inicio-icon.png" alt="Imagen de usuarios"
          class="overlay-image-equipo" />
        <div class="item-text">Informes</div>
      </div>
    </div>

    <div class="small-item" :style="{
      backgroundImage: `url(${require('@/assets/fondo1.jpg')})`
    }">
      <img src="@/assets/inicioDashboard/rectangulo.png" alt="Imagen de usuarios"
        class="overlay-image-equipo" />
      <img src="@/assets/inicioDashboard/cuaderno-inicio-icon.png" alt="Imagen de usuarios"
        class="overlay-image-cuaderno" />

      <div class="item-text-cuaderno">Analisis</div>
      <router-link to="/analisis" class="button-link-verde">
        Analisis
      </router-link>
    </div>
 </div>
</template>

<script>
export default {
  props: {
    user: {
      type: Object,
      required: true,
    },
    userInfo: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      showArrow: true, 
    };
  },
  name: "inicioDashboard",
  methods: {
    handleScroll() {
      const scrollPosition = window.scrollY; 
      this.showArrow = scrollPosition < 100; 
    },
  },
  mounted() {
    window.addEventListener("scroll", this.handleScroll); 
  },
  beforeUnmount() {
    window.removeEventListener("scroll", this.handleScroll); 
  },
};
</script>


<style scoped>
.login-background {
  background-image: url("@/assets/fondo1.jpg");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  height: 100vh;
  width: 100vw;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  flex-direction: column;
}

.text-overlay {
  position: absolute;
  color: white;
  text-align: left;
  font-size: 3.7rem;
  padding: 20px;
  max-width: 60%;
  left: 5%;
  top: 35%;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.7);
}

.scroll-arrow {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 3rem;
  color: white;
  animation: bounce 1s infinite;
}

.small-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr;
  grid-gap: 0px;
  height: 100vh;
  width: 100vw;
  position: relative;
}

.left-column {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  grid-gap: 0px;
  height: 100%;
  width: 100%;
}

.small-item {
  position: relative;
  background-size: cover;
  background-position: center;
  height: 100%;
  width: 100%;
  border-radius: 5px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}


.overlay-image {
  position: absolute;
  top: 20%;
  left: 50%;
  transform: translateX(-50%);
  width: 30%;
  z-index: 10;
}

.overlay-image-equipo {
  position: absolute;
  top: 20%;
  left: 50%;
  transform: translateX(-50%);
  width: 50%;
  z-index: 10;
}

.overlay-image-visitas {
  position: absolute;
  top: 25%;
  left: 52%;
  transform: translateX(-50%);
  width: 40%;
  z-index: 10;
}

.overlay-image-cuaderno {
  position: absolute;
  top: 35%;
  left: 50%;
  transform: translateX(-50%);
  width: 18%;
  z-index: 10;
}

.overlay-image-prescripcion {
  position: absolute;
  top: 15%;
  left: 50%;
  transform: translateX(-50%);
  width: 28%;
  z-index: 10;
}

/* Texto debajo de la imagen */
.item-text {
  position: absolute;
  bottom: 25%;
  left: 50%;
  transform: translateX(-50%);
  font-family: 'Open Sans', sans-serif;
  font-size: 40px;
  font-weight: 400;
  line-height: 40px;
  text-align: center;
  color: white;
}

.item-text-cuaderno {
  position: absolute;
  bottom: 35%;
  left: 50%;
  transform: translateX(-50%);
  font-family: 'Open Sans', sans-serif;
  font-size: 30px;
  font-weight: 400;
  line-height: 40px;
  text-align: center;
  color: white;
  z-index: 10;
}

.small-grid-derecha {
  display: grid;
  grid-template-columns: 1fr 1fr;
  /* Dos columnas de igual tamaño */
  grid-gap: 0px;
  height: 100vh;
  width: 100vw;
  position: relative;
}

.right-column {
  display: grid;
  grid-template-columns: 1fr 1fr;
  /* Dos columnas internas */
  grid-template-rows: 1fr 1fr;
  /* Dos filas internas */
  height: 100%;
  /* Que ocupe toda la altura */
  width: 100%;
  /* Que ocupe toda la anchura */
}

.small-item-derecha {
  position: relative;
  background-size: cover;
  background-position: center;
  height: 100%;
  width: 100%;
  border-radius: 5px;
  display: flex;
  flex-direction: column;
  /* Apila los elementos verticalmente */
  justify-content: center;
  align-items: center;
}


.small-item-prescripciones {
  position: relative;
  background-size: cover;
  background-position: center;
  height: 400px;
  /* Ajustar según sea necesario */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 0;
  /* Eliminar padding interno */
  width: 100%;
  /* Ocupa todo el ancho de la columna */
}


@media (max-width: 600px) {
  .text-overlay h1 {
    font-size: 2rem; /* Cambia el tamaño en pantallas más pequeñas */
  }

  .button-link-verde {
    font-size: 12px; /* Ajusta el tamaño de la fuente del botón */
    padding: 10px 15px; /* Añade un poco de espacio alrededor del botón */
  }

}

</style>
