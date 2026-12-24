const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

// REGISTRAR
router.post('/registro', async (req, res) => {
    try {
        const { nombre, apellido, usuario, celular, password } = req.body;

        // Verificar si ya existe
        const existe = await Usuario.findOne({ usuario });
        if (existe) return res.status(400).json({ error: 'Ese usuario ya existe' });

        // Encriptar contraseña
        const hash = await bcrypt.hash(password, 10);

        // Crear usuario
        const nuevoUsuario = new Usuario({
            nombre,
            apellido,
            usuario,
            celular,
            password: hash
        });

        await nuevoUsuario.save();

        res.json({ mensaje: 'Cuenta creada correctamente' });

    } catch (err) {
        res.status(500).json({ error: 'Error en el servidor' });
    }
});

// LOGIN
router.post('/login', async (req, res) => {
    try {
        const { usuario, password } = req.body;

        // Buscar usuario
        const usuarioEncontrado = await Usuario.findOne({ usuario });
        if (!usuarioEncontrado) return res.status(400).json({ error: 'Usuario o contraseña incorrectos' });

        // Verificar contraseña
        const passwordValida = await bcrypt.compare(password, usuarioEncontrado.password);
        if (!passwordValida) return res.status(400).json({ error: 'Usuario o contraseña incorrectos' });

        // Crear token
        const token = jwt.sign(
            { id: usuarioEncontrado._id, usuario: usuarioEncontrado.usuario },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.json({
            token,
            usuario: {
                nombre: usuarioEncontrado.nombre,
                apellido: usuarioEncontrado.apellido,
                usuario: usuarioEncontrado.usuario,
                celular: usuarioEncontrado.celular
            }
        });

    } catch (err) {
        res.status(500).json({ error: 'Error en el servidor' });
    }
});

module.exports = router;