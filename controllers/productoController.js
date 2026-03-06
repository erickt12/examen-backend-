const Producto = require('../models/Producto');
const { validationResult } = require('express-validator');

exports.obtenerProductos = async (req, res) => {
    try {
        const productos = await Producto.find();
        res.json(productos);
    } catch (error) {
        res.status(500).send('Hubo un error en el servidor');
    }
};

exports.crearProducto = async (req, res) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) {
        return res.status(400).json({ errores: errores.array() });
    }

    try {
        const nuevoProducto = new Producto(req.body);
        await nuevoProducto.save();
        res.status(201).json(nuevoProducto);
    } catch (error) {
        res.status(500).send('Hubo un error al crear el producto');
    }
};

const axios = require('axios');

exports.obtenerDatosExternos = async (req, res) => {
    try {
        const id = Math.floor(Math.random() * 20) + 1;
        const respuesta = await axios.get(`https://rickandmortyapi.com/api/character/${id}`);
        
        res.json({
            mensaje: "Datos recuperados de API externa con éxito",
            personaje: respuesta.data.name,
            especie: respuesta.data.species,
            origen: respuesta.data.origin.name
        });
    } catch (error) {
        res.status(500).send('Error al conectar con la API externa');
    }
};