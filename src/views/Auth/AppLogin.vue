<template>
  <div class="login-background">
    <div class="top-right-logo">
      <img src="@/assets/logo1.png" alt="Logo">
    </div>
    <div class="container">
      <div class="columns is-centered">
        <!-- Columna izquierda: Formulario de inicio de sesión -->
        <div class="column is-5">
          <div class="box login-box">
            <div class="has-text-centered">
              <h3 class="title is-3 has-text-white">Iniciar sesión</h3>
              <p class="has-text-white">
                Bienvenido, por favor inicie sesión para continuar.
              </p>
            </div>
            <hr>
            <form @submit.prevent="login">
              <div class="field">
                <label class="label has-text-white">Email</label>
                <div class="control has-icons-left">
                  <input
                    class="input"
                    type="email"
                    placeholder="Escriba su email"
                    v-model="email"
                    autocomplete="off"
                  />
                  <span class="icon is-small is-left">
                    <i class="fas fa-envelope"></i>
                  </span>
                </div>
              </div>
              <div class="field">
                <label class="label has-text-white">Contraseña</label>
                <div class="control has-icons-left">
                  <input
                    class="input"
                    type="password"
                    placeholder="Escriba su clave"
                    v-model="password"
                    autocomplete="off"
                  />
                  <span class="icon is-small is-left">
                    <i class="fas fa-lock"></i>
                  </span>
                </div>
              </div>
              <div class="buttons is-centered">
                <button type="submit" class="button login-button">Iniciar sesión</button>
              </div>
            </form>
            <div class="notification is-danger mt-10" v-if="error">
              {{ error }}
            </div>
            <div class="notification is-success mt-10" v-if="exito">
              {{ exito }}
            </div>
            <p class="has-text-centered mt-3 has-text-white">
              ¿Necesitas una cuenta? 
              <router-link class="has-text-white has-text-weight-bold" to="/register">
                Regístrate
              </router-link>
            </p>
            <p class="has-text-centered mt-1 has-text-white">
              <router-link class="has-text-white has-text-weight-bold" to="/recover">
                ¿Olvidaste tu contraseña?
              </router-link>
            </p>
          </div>
        </div>

        <!-- Columna derecha: Mensaje explicativo -->
        <div class="column is-5 has-text-centered">
          <div class="message-box">
            <h3 class="title is-3 has-text-white text-shadow">
              Herramienta para analizar tus proyectos
            </h3>
            <p class="subtitle is-5 has-text-white text-shadow">
              y mejorar la experiencia de usuario
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getAuth, setPersistence, inMemoryPersistence, signInWithEmailAndPassword } from 'firebase/auth';
import { app } from './ConfigFirebase.js';
import { getFirestore, collection, getDocs } from 'firebase/firestore';

const auth = getAuth(app);
const db = getFirestore(app);

export default {
  data() {
    return {
      email: '',
      password: '',
      error: '',
      exito: ''
    };
  },
  name: 'AppLogin',
  methods: {
    async login() {
      this.error = '';
      this.exito = '';
      
      if (this.email && this.password) {
        try {
          await setPersistence(auth, inMemoryPersistence);
          const userCredential = await signInWithEmailAndPassword(auth, this.email, this.password);
          const user = userCredential.user;

          const querySnapshot = await getDocs(collection(db, 'usuarios'));
          const usuarios = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          }));

          // Encontrar el usuario autenticado en la lista de usuarios
          const currentUser = usuarios.find(u => u.uid === user.uid);

          if (currentUser) {
            const userRole = currentUser.rol;

            if (userRole === 'Administrador' || userRole === 'Responsable') {
              this.$router.push('inicio');
            } else {
              this.$router.push('inicio');
            }

            this.exito = 'Acceso exitoso';
            setTimeout(() => {
              this.exito = '';
            }, 3000);
          } else {
            this.error = 'No se encontró el rol del usuario';
            setTimeout(() => {
              this.error = '';
            }, 3000);
          }

        } catch (error) {
          this.error = 'Correo o clave invalidos';
          setTimeout(() => {
            this.error = '';
          }, 3000);
        }
      } else {
        this.error = 'Todos los campos son requeridos';
        setTimeout(() => {
          this.error = '';
        }, 3000);
      }
    }
  }
};
</script>

<style scoped>

.top-right-logo {
  position: absolute;
  top: 20px;
  right: 50px;
  width: 15%;
}

.message-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%; 
}


.login-background {
  background-image: url("@/assets/fondo1.jpg");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  height: 100vh;
  width: 100vw;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
  position: relative; 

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
    position: absolute;
    z-index: 2;
  }
}

.container {
  margin-top: 5%;
}

.login-box {
  padding: 2rem;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  border-radius: 30px;
  background-color: #8C61FF; 
  border: 1px solid #ddd;
  color: white;
}

.message-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%; 
}
.text-shadow {
  text-shadow: 2px 2px 4px #FF79CE;
}

.login-box .input {
  background-color: #fff;
  color: #333;
}

.login-box .input:focus {
  border-color: #FF79CE;
  box-shadow: 0 0 0 0.2em rgba(255, 121, 206, 0.25);
}

.login-box .label {
  color: white;
}

.login-button {
  background-color: #FF79CE; /* Botón rosa */
  color: white;
}

.login-button:hover {
  background-color: #e667b8;
}

.buttons {
  margin-top: 1.5rem;
}

.notification {
  margin-top: 1rem;
}

@media screen and (max-width: 768px) {
  .login-box {
    padding: 1rem;
  }

  .message-box {
    margin-top: 2rem;
  }

  .title {
    font-size: 1.5rem;
  }

  .field {
    margin-bottom: 1rem;
  }
}
</style>
