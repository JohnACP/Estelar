const mongoose = require('mongoose');

const UsuarioSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true
    },
    apellido: {
        type: String,
        required: true
    },
    usuario: {
        type: String,
        required: true,
        unique: true
    },
    celular: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    foto: {
        type: String,
        default: ''
    },
    tipo: {
        type: String,
        default: 'cliente'
    }
}, { timestamps: true });

module.exports = mongoose.model('Usuario', UsuarioSchema);