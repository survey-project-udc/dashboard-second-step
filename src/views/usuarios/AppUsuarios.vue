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
    <div v-if="loading" class="loading-screen">
      <p>Cargando...</p>
    </div>
    <div class="container mt-10">
      <h1 class="title-principal is-3 margen">Usuarios</h1>
      <button class="margen button-principal mt-50" @click="toggleForm()">
        <span class="icon is-small">
          <i class="fas fa-user"></i>
        </span>
        <span>{{ mostrarFormulario ? 'Cerrar Formulario' : 'Agregar Usuario' }}</span>
      </button>
    </div>
   

    <div class="container mb-50">
      <div class="table-container texto">
        <div class="field mt-30">
          <label class="label">Buscar usuarios</label>
          <div class="control">
            <input class="input search-input" type="text" placeholder="Buscar por nombre..."
              v-model="searchQueryUsuarios" @input="filtrarUsuarios">
          </div>
        </div>
        <table class="table is-striped is-fullwidth is-hoverable texto">
          <thead>
            <tr>
              <th>#</th>
              <th>Nombre</th>
              <th>Apellido</th>
              <th>Email</th>
              <th>Rol</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(usuario, index) in paginatedUsuarios" :key="usuario.id">
              <td>{{ (paginaActual - 1) * itemsPorPagina + index + 1 }}</td>
              <td>{{ usuario.nombre }}</td>
              <td>{{ usuario.apellido }}</td>
              <td>{{ usuario.email }}</td>
              <td>{{ usuario.rol }}</td>
              <td>
                <div class="buttons is-centered">
                  <div class="edit-button" @click="cargarUsuarioParaEdicion(usuario)">
                    <span class="icon-edit">
                      <i class="fas fa-edit"></i> <!-- Ícono de editar -->
                    </span>
                    <span class="action-text-edit texto">Editar</span> <!-- Texto de editar -->
                  </div>

                  <div class="action-button" @click="showDeleteModal(usuario.id)">
                    <span class="icon">
                      <i class="fas fa-trash-alt"></i> <!-- Ícono de eliminar -->
                    </span>
                    <span class="action-text texto
                    ">Eliminar</span> <!-- Texto de eliminar -->
                  </div>
                </div>
              </td>

            </tr>
          </tbody>
        </table>
      </div>

      <div class="pagination-buttons">
        <button class="button" @click="cambiarPagina(paginaActual - 1)" :disabled="paginaActual === 1">
          Anterior
        </button>
        <button class="button" @click="cambiarPagina(paginaActual + 1)" :disabled="paginaActual === pageCount">
          Siguiente
        </button>
      </div>
    </div>

  </div>

  <!-- MODALESS -->
   <!-- Modal para el formulario de usuario -->
   <div class="modal" :class="{ 'is-active': mostrarFormulario }">
      <div class="modal-background" @click="toggleForm()"></div>
      <div class="modal-card" style="width: 80vw;">
        <header class="modal-card-head">
          <p class="modal-card-title">{{ editMode ? 'Editar Usuario' : 'Agregar Usuario' }}</p>
          <button class="delete" aria-label="close" @click="toggleForm()"></button>
        </header>
        <section class="modal-card-body">
          <form @submit.prevent="editMode ? editUsuario() : addUsuario()">
            <div class="columns is-multiline">
              <!-- Nombre -->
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
              <!-- Apellido -->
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
              <!-- cedula -->
              <div class="column is-6">
                <div class="field">
                  <label class="label">Celular</label>
                  <div class="control has-icons-left">
                    <input class="input" type="text" placeholder="Ingrese su número" v-model="cedula">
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
                    <input class="input" type="text" placeholder="Ingrese estudios realizados" v-model="estudiosR">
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
                    <input class="input" type="text" placeholder="Ingrese su experiencia" v-model="experiencia"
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
                    <input class="input" type="email" placeholder="Ingrese su email" v-model="email" autocomplete="off">
                    <span class="icon is-small is-left">
                      <i class="fas fa-envelope"></i>
                    </span>
                  </div>
                </div>
              </div>
              <!-- Rol -->
              <div class="column is-6">
                <div class="field">
                  <label class="label">Rol</label>
                  <p class="control has-icons-left">
                    <span class="select">
                      <select v-model="selectedRole">
                        <option disabled value="">Seleccione un rol</option>
                        <option>Administrador</option>
                        <option>Agronomo</option>
                        <option>Responsable</option>
                        <option>Agricultor</option>
                      </select>
                    </span>
                    <span class="icon is-small is-left">
                      <i class="fa-solid fa-person"></i>
                    </span>
                  </p>
                </div>
              </div>
              <!-- Contraseña -->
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
            <div class="control">
              <button class="boton-guardar" type="submit">{{ editMode ? 'Guardar' : 'Agregar' }}</button>
            </div>
          </form>
        </section>
      </div>
    </div>
     <!-- Modal de confirmación de eliminación -->
     <div class="modal" :class="{ 'is-active': isDeleteModalActive }">
      <div class="modal-background"></div>
      <div class="modal-card">
        <header class="modal-card-head">
          <p class="modal-card-title">Confirmar Eliminación</p>
          <button class="delete" aria-label="close" @click="closeDeleteModal"></button>
        </header>
        <section class="modal-card-body">
          <p>¿Estás seguro de que deseas eliminar este usuario?</p>
        </section>
        <footer class="modal-card-foot">
          <button class="button is-danger" @click="deleteUsuario(selectedUserId)">Eliminar</button>
          <button class="button ml-10" @click="closeDeleteModal">Cancelar</button>
        </footer>
      </div>
    </div>
</template>

<script>
import { auth, db } from '../Auth/ConfigFirebase.js';
import { collection, getDocs, doc, setDoc, updateDoc, deleteDoc, } from 'firebase/firestore';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';

export default {
  props: {
  user: {
    type: Object,
    required: false  // Si no es obligatorio
  },
  userInfo: {
    type: Object,
    required: false  // Si no es obligatorio
  }
},
  name: 'AppUsuarios',
  data() {
    return {
      usuarios: [],
      paginatedUsuarios: [],
      mostrarFormulario: false,
      editMode: false,
      name: '',
      surname: '',
      cedula: '',
      estudiosR: '',
      experiencia: '',
      email: '',
      selectedRole: '',
      password: '',
      error: '',
      exito: '',
      paginaActual: 1,
      itemsPorPagina: 5,
      selectedUserId: null,
      isDeleteModalActive: false,
      loading: false,
      searchQueryUsuarios: '',
      filteredUsuarios: []
    };
  },
  created() {
    this.cargarUsuarios();
  },
  computed: {
    pageCount() {
      return Math.ceil(this.usuarios.length / this.itemsPorPagina);
    },
  },
  methods: {
    filtrarUsuarios() {
      const term = this.searchQueryUsuarios.toLowerCase();
      this.filteredUsuarios = this.usuarios.filter(usuarios =>
        usuarios.nombre.toLowerCase().includes(term)
      );
      this.paginaActual = 1; // Reiniciar a la primera página tras la búsqueda
      this.paginacionUsuarios(); // Llamar a la paginación después de filtrar las sensor
    },
    async cargarUsuarios() {
      try {
        const querySnapshot = await getDocs(collection(db, 'usuarios'));
        this.usuarios = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        this.filteredUsuarios = this.usuarios;
        this.paginacionUsuarios();
      } catch (error) {
        this.error = 'Error al cargar los usuarios';
        setTimeout(() => {
          this.error = '';
        }, 3000);
      }
    },
    showDeleteModal(userId) {
      this.selectedUserId = userId;
      this.isDeleteModalActive = true;
    },

    closeDeleteModal() {
      this.isDeleteModalActive = false;
      this.selectedUserId = null;
    },

    async deleteUsuario(userId) {
      try {
        await deleteDoc(doc(db, 'usuarios', userId));
        this.cargarUsuarios();
        this.exito = 'Usuario eliminado exitosamente';
        setTimeout(() => {
          this.exito = '';
        }, 3000);
        this.closeDeleteModal();
      } catch (error) {
        this.error = error.message;
        setTimeout(() => {
          this.error = '';
        }, 3000);
      }
    },



    cambiarPagina(pageNumber) {
      if (pageNumber < 1 || pageNumber > this.pageCount) {
        return;
      }
      this.paginaActual = pageNumber;
      this.paginacionUsuarios();
    },
    paginacionUsuarios() {
      const startIndex = (this.paginaActual - 1) * this.itemsPorPagina;
      const endIndex = startIndex + this.itemsPorPagina;
      this.paginatedUsuarios = this.filteredUsuarios.slice(startIndex, endIndex);
    },
    toggleForm() {
      this.mostrarFormulario = !this.mostrarFormulario;
      this.limpiarFormulario();
    },

    limpiarFormulario() {
      this.name = '';
      this.surname = '';
      this.cedula = '';
      this.experiencia = '';
      this.estudiosR = '';
      this.email = '';
      this.selectedRole = '';
      this.password = '';
      this.editMode = false;
    },


    async addUsuario() {
      this.error = '';
      this.exito = '';
      this.loading = true;

      const currentUser = auth.currentUser;

      try {
        if (this.name && this.surname && this.cedula && this.estudiosR && this.experiencia && this.email && this.selectedRole && this.password) {
          await createUserWithEmailAndPassword(auth, this.email, this.password);

          await setDoc(doc(db, 'usuarios', auth.currentUser.uid), {
            nombre: this.name,
            apellido: this.surname,
            celular: this.cedula,
            estudiosR: this.estudiosR,
            experiencia: this.experiencia,
            email: this.email,
            rol: this.selectedRole,
            uid: auth.currentUser.uid
          });

          if (currentUser) {
            await signInWithEmailAndPassword(auth, currentUser.email, this.password);
          }

          this.name = '';
          this.surname = '';
          this.cedula = '';
          this.estudiosR = '';
          this.experiencia = '';
          this.email = '';
          this.selectedRole = '';
          this.password = '';
          this.exito = 'Registro exitoso';
          setTimeout(() => {
            this.exito = '';
          }, 3000);
          this.cargarUsuarios();
          this.toggleForm();

        } else {
          this.error = 'Todos los campos son requeridos';
          setTimeout(() => {
            this.error = '';
          }, 3000);
        }
      } catch (error) {
        this.error = error.message;
        setTimeout(() => {
          this.error = '';
        }, 3000);
      } finally {
        this.loading = false;
      }
    },

    async editUsuario() {
      this.error = '';
      this.exito = '';

      try {
        if (this.name && this.surname && this.cedula && this.estudiosR && this.experiencia && this.email && this.selectedRole) {
          await updateDoc(doc(db, 'usuarios', this.selectedUserId), {
            nombre: this.name,
            apellido: this.surname,
            celular: this.cedula,
            estudiosR: this.estudiosR,
            experiencia: this.experiencia,
            email: this.email,
            rol: this.selectedRole,
          });
          this.exito = 'Usuario actualizado exitosamente';
          setTimeout(() => {
            this.exito = '';
          }, 3000);
          this.cargarUsuarios();
          this.toggleForm();

        } else {
          this.error = 'Todos los campos son requeridos';
          setTimeout(() => {
            this.error = '';
          }, 3000);
        }
      } catch (error) {
        this.error = error.message;
        setTimeout(() => {
          this.error = '';
        }, 3000);
      }
    },
    async cargarUsuarioParaEdicion(usuario) {
      this.editMode = true;
      this.selectedUserId = usuario.id;

      this.name = usuario.nombre;
      this.surname = usuario.apellido;
      this.cedula = usuario.celular;
      this.estudiosR = usuario.estudiosR;
      this.experiencia = usuario.experiencia;
      this.email = usuario.email;
      this.selectedRole = usuario.rol;
      this.mostrarFormulario = true;
    },
  },
};
</script>

<style scoped>

.margin {
  margin: 5px;
}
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

.button.is-rounded {
  border-radius: 50%;
  width: 36px;
  height: 36px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.is-light {
  background-color: #f7f7f7;
}

.is-striped tbody tr:nth-child(even) {
  background-color: #f9f9f9;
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

.notification.is-danger {
  background-color: #ff3860;
  color: white;
}

.notification.is-danger .delete {
  color: white;
}

.notification.is-success {
  background-color: #23d160;
  color: white;
}

.notification.is-success .delete {
  color: white;
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }

  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.notification-container {
  animation: slideIn 0.5s forwards;
}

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

.table th{
  text-align: center;
}
.loading-screen p {
  color: white;
  font-size: 24px;
}

@media (max-width: 600px) {
  .margen {
    margin-left: 30px;
  }
}
</style>
