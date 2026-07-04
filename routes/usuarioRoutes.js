const express = require('express');
const router = express.Router();
const Usuario = require('../models/Usuario');

// GET - listar todos los usuarios (devuelve JSON)
router.get('/', async (req, res) => {
  try {
    const usuarios = await Usuario.find();
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST - crear un usuario (redirige al inicio)
router.post('/', async (req, res) => {
  try {
    const usuario = new Usuario(req.body);
    await usuario.save();
    res.redirect('/');  // Redirige a la página de inicio
  } catch (error) {
    res.status(400).send('❌ Error al crear usuario: ' + error.message);
  }
});

module.exports = router;