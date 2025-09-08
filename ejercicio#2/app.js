const express = require('express');
const cors = require('cors');
const { conectarDB, sequelize } = require('./src/config/db');
const librosRoutes = require('./src/routes/libros');
const usuariosRoutes = require('./src/routes/usuarios');
require('dotenv').config();

const app = express();

conectarDB().then(async () => {
	// Sincronizar modelos con la Bd se uso SQLerver
	await sequelize.sync();
	console.log('Modelos sincronizados');
});

app.use(cors());
app.use(express.json());

app.use('/api/libros', librosRoutes);
app.use('/api/usuarios', usuariosRoutes);

// Documentación Swagger
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Interfaz web simple solo con funcionalidad
app.use(express.static('./src/public'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor iniciado en puerto ${PORT}`));
