const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const path = require('path');

const env = require('./config/env');
const routes = require('./routes');
const errorHandler = require('./middlewares/errorHandler');
const swaggerDefinition = require('./docs/swagger');

const app = express();

const swaggerSpec = swaggerJsdoc({
  definition: swaggerDefinition,
  apis: [],
});

app.use(helmet());
app.use(cors({ origin: env.cors.origin, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const limiter = rateLimit({
  windowMs: env.rateLimit.window * 60 * 1000,
  max: env.rateLimit.max,
  message: { error: 'Demasiadas solicitudes, intente de nuevo más tarde' },
});
app.use('/api', limiter);

app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/', (req, res) => {
  res.json({
    message: 'API Tienda Deportiva',
    version: '1.0.0',
    docs: '/api-docs',
  });
});

app.use('/api', routes);

app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

app.use(errorHandler);

module.exports = app;
