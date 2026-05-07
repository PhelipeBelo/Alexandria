// server.js
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./src/config/swagger');
const router = require('./src/routes');
const errorHandler = require('./src/middlewares/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors({
  origin: "*", // Libera para qualquer origem testar
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/api', router);

app.get('/', (req, res) => {
  res.json({
    message: 'Alexandria API está no ar',
    docs: `http://localhost:${PORT}/api-docs`,
  });
});

app.use(errorHandler);

// ✅ só faz listen se for executado diretamente (não quando importado pelo Vitest)
if (require.main === module) {
  app.listen(PORT, () => {
    console.clear();
    console.log(`Servidor rodando em http://localhost:${PORT}`);
    console.log(`Documentação Swagger em http://localhost:${PORT}/api-docs`);
  });
}

module.exports = app; // ✅ exporta o app para o Supertest