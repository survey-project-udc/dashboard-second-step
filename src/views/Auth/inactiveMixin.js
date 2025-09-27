// src/mixins/inactiveMixin.js
import { getAuth, signOut } from 'firebase/auth';

export default {
  data() {
    return {
      inactivityTimeout: null,
      warningTimeout: null,
      inactivityTime: 5 * 60 * 1000, // 5 minutos en milisegundos
      warningTime: 10 * 1000, // Mostrar advertencia 10 segundos antes de la inactividad
      showWarning: false,
      isAuthenticated: false,
    };
  },
  methods: {
    resetInactivityTimeout() {
      if (!this.isAuthenticated) return;

      clearTimeout(this.inactivityTimeout);
      clearTimeout(this.warningTimeout);
      this.showWarning = false;

      this.warningTimeout = setTimeout(() => {
        this.showWarning = true;
      }, this.inactivityTime - this.warningTime);

      this.inactivityTimeout = setTimeout(this.handleInactivity, this.inactivityTime);
    },
    handleInactivity() {
      const auth = getAuth();
      signOut(auth)
        .then(() => {
          this.$router.push({ name: 'login' });
        })
        .catch((error) => {
          console.error('Error al cerrar sesión:', error);
        });
    },
    setupInactivityListeners() {
      window.addEventListener('mousemove', this.resetInactivityTimeout);
      window.addEventListener('keydown', this.resetInactivityTimeout);
      window.addEventListener('click', this.resetInactivityTimeout);
      this.resetInactivityTimeout();
    },
    removeInactivityListeners() {
      window.removeEventListener('mousemove', this.resetInactivityTimeout);
      window.removeEventListener('keydown', this.resetInactivityTimeout);
      window.removeEventListener('click', this.resetInactivityTimeout);
      clearTimeout(this.inactivityTimeout);
      clearTimeout(this.warningTimeout);
    },
  },
  watch: {
    isAuthenticated(newVal) {
      if (newVal) {
        this.setupInactivityListeners();
      } else {
        this.removeInactivityListeners();
      }
    }
  },
  mounted() {
    this.setupInactivityListeners();
  },
  beforeDestroy() {
    this.removeInactivityListeners();
  },
};
