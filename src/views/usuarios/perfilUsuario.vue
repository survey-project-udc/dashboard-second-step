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
      <h1 class="title-principal is-3 margen">Perfil de usuario</h1>
    </div>
    <div v-if="userData">
      <div class="container mt-30">
        
        <div class="columns is-multiline margen">
          <!-- Nombre -->
          <div class="column is-6">
            <div class="field">
              <label class="label">Nombre</label>
              <div class="control has-icons-left">
                <input class="input" type="text" placeholder="Ingrese su nombre" v-model="userData.nombre">
                <span class="icon is-small is-left">
                  <i class="fa-solid fa-user"></i>
                </span>
              </div>
            </div>
          </div>
          <!-- Apellido -->
          <div class="column is-6">
            <div class="field">
              <label class="label">Apellido</label>
              <div class="control has-icons-left">
                <input class="input" type="text" placeholder="Ingrese su apellido" v-model="userData.apellido">
                <span class="icon is-small is-left">
                  <i class="fa-solid fa-user"></i>
                </span>
              </div>
            </div>
          </div>
          <!-- Celular -->
          <div class="column is-6">
            <div class="field">
              <label class="label">Celular</label>
              <div class="control has-icons-left">
                <input class="input" type="text" placeholder="Ingrese su número" v-model="userData.celular">
                <span class="icon is-small is-left">
                  <i class="fa-solid fa-mobile-retro"></i>
                </span>
              </div>
            </div>
          </div>
          <!-- Estudios Realizados -->
          <div class="column is-6">
            <div class="field">
              <label class="label">Estudios realizados</label>
              <div class="control has-icons-left">
                <input class="input" type="text" placeholder="Ingrese estudios realizados" v-model="userData.estudiosR">
                <span class="icon is-small is-left">
                  <i class="fa-solid fa-graduation-cap"></i>
                </span>
              </div>
            </div>
          </div>
          <!-- Experiencia -->
          <div class="column is-6">
            <div class="field">
              <label class="label">Experiencia</label>
              <div class="control has-icons-left">
                <input class="input" type="text" placeholder="Ingrese su experiencia" v-model="userData.experiencia"
                  autocomplete="off">
                <span class="icon is-small is-left">
                  <i class="fas fa-briefcase"></i>
                </span>
              </div>
            </div>
          </div>
          <!-- Email -->
          <div class="column is-6">
            <div class="field">
              <label class="label">Email</label>
              <div class="control has-icons-left">
                <input class="input" type="email" placeholder="Ingrese su email" v-model="userData.email"
                  autocomplete="off" readonly>
                <span class="icon is-small is-left">
                  <i class="fas fa-envelope"></i>
                </span>
              </div>
            </div>
          </div>
          <div class="column is-6">
            <div class="field">
              <label class="label">Rol</label>
              <div class="control has-icons-left">
                <input class="input" type="email" v-model="userData.rol" autocomplete="off" readonly>
                <span class="icon is-small is-left">
                  <i class="fas fa-envelope"></i>
                </span>
              </div>
            </div>
          </div>
          <!-- Checkbox para cambiar contraseña -->
          <div class="column is-6">
            <div class="field">
              <label class="checkbox">
                <input type="checkbox" v-model="changePassword">
                Cambiar Contraseña
              </label>
            </div>
          </div>
          <!-- Nueva Contraseña -->
          <div class="column is-6" v-if="changePassword">
            <div class="field">
              <label class="label">Nueva Contraseña</label>
              <div class="control has-icons-left">
                <input class="input" type="password" v-model="newPassword" autocomplete="off">
                <span class="icon is-small is-left">
                  <i class="fas fa-lock"></i>
                </span>
              </div>
            </div>
          </div>
          <!-- Botón de actualizar -->
          <div class="column is-6">
            <div class="field">
              <div class="control">
                <button class="button is-primary" @click="actualizarUsuario">Actualizar Usuario</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-else>
      Cargando datos de usuario...
    </div>
  </div>
</template>

<script>
import { db } from '../Auth/ConfigFirebase.js';
import { collection, query, where, getDocs, updateDoc, doc } from 'firebase/firestore';
import { updatePassword } from "firebase/auth";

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
      isOpen: false,
      userData: null,
      newEmail: '',
      newPassword: '',
      changePassword: false,
      error: '',
      exito: '',
    };
  },
  methods: {
    toggleMenu() {
      this.isOpen = !this.isOpen;
    },
    closeMenu() {
      this.isOpen = false;
    },
    async fetchUserName() {
      try {
        const usuariosRef = collection(db, 'usuarios');
        const q = query(usuariosRef, where('uid', '==', this.user.uid));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          querySnapshot.forEach(doc => {
            this.userData = doc.data(); // Asigna todos los datos del usuario encontrado
          });
        } else {
          this.error = 'No se encontró un usuario';
          setTimeout(() => {
            this.error = '';
          }, 3000);
        }
      } catch (error) {
        this.error = 'Error al cargar los usuarios';
        setTimeout(() => {
          this.error = '';
        }, 3000);
      }
    },
    async actualizarUsuario() {
      try {
        const newPassword = this.newPassword.trim();
        const usuariosRef = collection(db, 'usuarios');
        const q = query(usuariosRef, where('uid', '==', this.user.uid));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          querySnapshot.forEach(async docSnapshot => {
            const docRef = doc(db, 'usuarios', docSnapshot.id); // Obtén la referencia correcta al documento
            await updateDoc(docRef, {
              nombre: this.userData.nombre,
              apellido: this.userData.apellido,
              celular: this.userData.celular,
              estudiosR: this.userData.estudiosR,
              experiencia: this.userData.experiencia,
            });

            // Opcional: actualizar la contraseña si se proporcionó una nueva
            if (this.changePassword && newPassword) {
              await updatePassword(this.user, newPassword);
              this.exito = 'Clave actualizada exitosamente';
              setTimeout(() => {
                this.exito = '';
              }, 3000);
            }

            this.exito = 'Datos del usuario actualizados exitosamente';
            setTimeout(() => {
              this.exito = '';
            }, 3000);
          });
        } else {
          this.error = 'No se encontró ningún usuario';
          setTimeout(() => {
            this.error = '';
          }, 3000);
        }
      } catch (error) {
        this.error = 'Error al actualizar los usuarios';
        setTimeout(() => {
          this.error = '';
        }, 3000);
      }
    }
  },
  created() {
    this.fetchUserName();
  }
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


@media (max-width: 600px) {
  .margen {
    margin-left: 30px;
  }
}
</style>