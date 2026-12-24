const express = require('express');
const router = express.Router();
const Pedido = require('../models/Pedido');
const verificarToken = require('../middleware/auth');

// CREAR PEDIDO
router.post('/', verificarToken, async (req, res) => {
    try {
        const { productos, total } = req.body;

        const numeroPedido = Math.floor(Math.random() * 1000000);

        const nuevoPedido = new Pedido({
            numeroOrden: numeroPedido,
            usuario: req.usuario.id,
            productos,
            total
        });

        await nuevoPedido.save();

        res.json({ mensaje: 'Pedido creado', numeroOrden: numeroPedido });

    } catch (err) {
        res.status(500).json({ error: 'Error al crear pedido' });
    }
});

// OBTENER PEDIDOS DEL USUARIO
router.get('/mios', verificarToken, async (req, res) => {
    try {
        const pedidos = await Pedido.find({ usuario: req.usuario.id }).sort({ fecha: -1 });
        res.json(pedidos);
    } catch (err) {
        res.status(500).json({ error: 'Error al obtener pedidos' });
    }
});

module.exports = router;