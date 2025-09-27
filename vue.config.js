const { defineConfig } = require('@vue/cli-service');

module.exports = defineConfig({
  transpileDependencies: true,
  productionSourceMap: false, // Puedes añadir esto para deshabilitar los source maps en producción si no los necesitas
});
