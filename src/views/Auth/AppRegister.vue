<template>
    <div class="container">
      <div class="columns is-centered">
        <div class="column is-6">
          <div class="box register-box">
            <h3 class="title is-3 has-text-centered">Crear una cuenta</h3>
            <hr>
            <form @submit.prevent="register">
              <div class="columns is-multiline">
                <div class="column is-6">
                  <div class="field">
                    <label class="label">Nombre</label>
                    <div class="control has-icons-left">
                      <input class="input" type="text" placeholder="Ingrese su nombre" v-model="name">
                      <span class="icon is-small is-left">
                        <i class="fa-solid fa-user"></i>
                      </span>
                    </div>
                  </div>
                </div>
                <div class="column is-6">
                  <div class="field">
                    <label class="label">Apellido</label>
                    <div class="control has-icons-left">
                      <input class="input" type="text" placeholder="Ingrese su apellido" v-model="surname">
                      <span class="icon is-small is-left">
                        <i class="fa-solid fa-user"></i>
                      </span>
                    </div>
                  </div>
                </div>
                <div class="column is-6">
                  <div class="field">
                    <label class="label">Celular</label>
                    <div class="control has-icons-left">
                      <input class="input" type="text" placeholder="Ingrese su número" v-model="phone">
                      <span class="icon is-small is-left">
                        <i class="fa-solid fa-mobile-retro"></i>
                      </span>
                    </div>
                  </div>
                </div>
                <div class="column is-6">
                  <div class="field">
                    <label class="label">Email</label>
                    <div class="control has-icons-left">
                      <input class="input" type="email" placeholder="Ingrese su email" v-model="email" autocomplete="off">
                      <span class="icon is-small is-left">
                        <i class="fas fa-envelope"></i>
                      </span>
                    </div>
                  </div>
                </div>
                <div class="column is-6">
                  <div class="field">
                    <label class="label">Rol</label>
                    <p class="control has-icons-left">
                      <span class="select">
                        <select v-model="selectedRole">
                          <option disabled value="">Seleccione un rol</option>
                          <option>A</option>
                          <option>R</option>
                        </select>
                      </span>
                      <span class="icon is-small is-left">
                        <i class="fa-solid fa-person"></i>
                      </span>
                    </p>
                  </div>
                </div>
                <div class="column is-6">
                  <div class="field">
                    <label class="label">Contraseña</label>
                    <div class="control has-icons-left">
                      <input class="input" type="password" v-model="password" autocomplete="off">
                      <span class="icon is-small is-left">
                        <i class="fas fa-lock"></i>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <button type="submit" class="button has-background-link has-text-white mt-10">Registrarme</button>
              <p class="has-text-centered mt-3">
                ¿Ya tiene una cuenta? <router-link class="has-text-link" to="/login">Inicia sesión</router-link>
              </p>
            </form>
  
            <div class="notification is-danger mt-10" v-if="error">
              {{ error }}
            </div>
  
            <div class="notification is-success mt-10" v-if="exito">
              {{ exito }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>

<script>
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import { getFirestore, doc, setDoc } from 'firebase/firestore';
import {app} from './ConfigFirebase.js';

const auth = getAuth(app);
const db = getFirestore(app);

export default {
    data() {
        return {
            name: '',
            surname: '',
            phone: '',
            email: '',
            selectedRole: '',
            password: '',
            error: '',
            exito: ''
        }
    },
    name: 'AppRegister',
    methods: {
        async register() {
            this.error = '';
            this.exito = '';
            if (this.name && this.surname && this.phone && this.email && this.selectedRole && this.password) {
                try {
                    const userCredential = await createUserWithEmailAndPassword(auth, this.email, this.password);
                    const user = userCredential.user;
                    await setDoc(doc(db, "usuarios", user.uid), {
                        nombre: this.name,
                        apellido: this.surname,
                        celular: this.phone,
                        email: this.email,
                        rol: this.selectedRole,
                        uid: user.uid
                    });
                    this.name = '';
                    this.surname = '';
                    this.phone = '';
                    this.email = '';
                    this.selectedRole = '';
                    this.password = '';
                    this.exito = 'Registro exitoso';
                    setTimeout(() => {
                        this.exito = '';
                    }, 3000);
                    // Redirigir al dashboard
                    this.$router.push({ name: 'dashboard' });
                } catch (error) {
                    this.error = error.message;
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
}
</script>
<style scoped>

.register-box {
  padding: 2rem;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  background-color: #fff;
  border: 1px solid #ddd;
}

.title {
  margin-bottom: 1rem;
}

.field {
  margin-bottom: 0.1rem;
}

.buttons {
  margin-top: 0.5rem;
}

.button {
  width: 100%;
}

.notification {
  margin-top: 1rem;
}

</style>