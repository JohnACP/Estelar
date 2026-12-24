const mongoose = require('mongoose');

const PedidoSchema = new mongoose.Schema({
    numeroOrden: {
        type: Number,
        required: true
    },
    usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true
    },
    productos: {
        type: String,
        required: true
    },
    total: {
        type: Number,
        required: true
    },
    estado: {
        type: String,
        default: 'pendiente'
    }
}, { timestamps: true });

module.exports = mongoose.model('Pedido', PedidoSchema);