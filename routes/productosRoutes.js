const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const productoController = require('../controllers/productoController');

router.get('/', productoController.obtenerProductos);

router.post('/', 
    [
        check('nombre', 'El nombre es obligatorio').not().isEmpty(),
        check('precio', 'El precio debe ser un número').isNumeric()
    ],
    productoController.crearProducto
);
router.get('/externo', productoController.obtenerDatosExternos);
module.exports = router;