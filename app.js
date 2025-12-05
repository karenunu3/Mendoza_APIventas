const express = require('express');
const app = express();
require('dotenv').config();
require ('./src/database/index.db')

const prodRoutes = require('./src/routes/product.route.js');

// Middlewares
app.use(express.json());
// Rutas
app.use('/api/productos', prodRoutes);
app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});
