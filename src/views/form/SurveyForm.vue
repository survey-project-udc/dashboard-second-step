<template>
  <div class="notification-container" v-if="error">
    <div class="notification is-danger">
      <button class="delete" @click="error = ''"></button>
      {{ error }}
    </div>
  </div>
  <div class="notification-container" v-if="exito">
    <div class="notification is-success">
      <button class="delete" @click="exito = ''"></button>
      {{ exito }}
    </div>
  </div>
  <div class="login-background">
    <div class="container mt-10">
      <h1 class="title-principal is-3 margen">SurveyForm</h1>
    </div>

    <!-- Página embebida -->
    <div class="iframe-container">
      <iframe 
        src="http://localhost:5173/" 
        frameborder="0"
        width="100%" 
        height="600px"
        allowfullscreen>
      </iframe>
    </div>

  </div>
</template>



<script>

export default {
  name: 'SurveyForm',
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
     
    };
  },
  created() {
  
  },
  computed: {
    
  },
  methods: {
    

    }
  }
 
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

.iframe-container {
  width: 100%;
  max-width: 1200px;
  height: 600px;
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}
</style>