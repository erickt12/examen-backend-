const express = require('express');
const cors = require('cors');
require('dotenv').config();
const conectarDB = require('./config/db');
const logger = require('./middlewares/logger'); // <-- Paso 1: Importar tu middleware

const app = express();

conectarDB();

app.use(cors());
app.use(express.json());
app.use(logger); 

app.use('/api/productos', require('./routes/productosRoutes'));

app.get('/', (req, res) => {
    res.send('Servidor de ByAlex funcionando y conectado a Atlas 🚀');
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});