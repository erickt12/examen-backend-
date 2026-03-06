const mongoose = require('mongoose');

const ProductoSchema = new mongoose.Schema({
    nombre: { 
        type: String, 
        required: true, 
        trim: true 
    },
    descripcion: { 
        type: String, 
        required: true 
    },
    precio: { 
        type: Number, 
        required: true 
    },
    stock: { 
        type: Number, 
        required: true,
        default: 0 
    },
    categoria: { 
        type: String, 
        required: true 
    },
    imagen: { 
        type: String, 
        default: "https://via.placeholder.com/150" 
    },
    fechaCreacion: { 
        type: Date, 
        default: Date.now 
    }
});

module.exports = mongoose.model('Producto', ProductoSchema);