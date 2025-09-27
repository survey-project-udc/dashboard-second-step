<template>
 
  <div class="login-background">
    <div class="container mt-10">
      <h1 class="title-principal is-3 margen">Informes</h1>
      <!-- Botón para generar el PDF -->
      <button @click="generatePDF" class="">
        Descargar PDF
      </button>
    </div>
  </div>
</template>

<script>

export default {
  name: 'AppInformes',
  props: {
    user: {
      type: Object,
      default: null,
    },
    userInfo: {
      type: Object,
      default: null,
    },
  },
  methods: {
  },
};
</script>

<style scoped>
.login-background {
  background-image: url("@/assets/fondo1.jpg");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  flex-direction: column;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(255, 255, 255, 0.16);
    backdrop-filter: blur(15px);
    z-index: 1;
  }

  >* {
    position: relative;
    z-index: 2;
  }
}

.download-button {
  background-color: #4CAF50;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;
  margin-bottom: 20px;
}

.download-button:hover {
  background-color: #45a049;
}
</style>