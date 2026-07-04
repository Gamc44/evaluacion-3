const express = require('express');
const router = express.Router();
const Pedido = require('../models/Pedido');

// GET - listar pedidos con datos del usuario (agregación $lookup) y renderizar vista
router.get('/', async (req, res) => {
  try {
    const pedidos = await Pedido.aggregate([
      {
        $lookup: {
          from: 'usuarios',   // nombre de la colección en MongoDB (en minúscula y plural)
          localField: 'usuario',
          foreignField: '_id',
          as: 'usuarioInfo'
        }
      },
      { $unwind: '$usuarioInfo' } // convierte el array en objeto
    ]);
    res.render('pedidos', { pedidos });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST - crear un pedido (redirige a la lista de pedidos)
router.post('/', async (req, res) => {
  try {
    const pedido = new Pedido(req.body);
    await pedido.save();
    res.redirect('/api/pedidos'); // Redirige a la lista de pedidos
  } catch (error) {
    res.status(400).send('❌ Error al crear pedido: ' + error.message);
  }
});

module.exports = router;