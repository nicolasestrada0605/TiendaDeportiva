const app = require('./app');
const env = require('./config/env');

app.listen(env.port, () => {
  console.log(`Servidor corriendo en puerto ${env.port}`);
  console.log(`Documentación: http://localhost:${env.port}/api-docs`);
  console.log(`Entorno: ${env.nodeEnv}`);
});
