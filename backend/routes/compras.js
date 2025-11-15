const express = require('express');
const router = express.Router();
const Compra = require('../models/Compra');

router.post('/', async (req, res) => {
  console.log('Compra recibida en backend:', req.body);  // << Aquí
  try {
    const nuevaCompra = new Compra(req.body);
    await nuevaCompra.save();
    res.status(201).json(nuevaCompra);
  } catch (err) {
    console.error('Error guardando compra:', err);
    res.status(500).json({ error: 'Error al guardar la compra' });
  }
});


router.get('/:userId', async (req, res) => {
  try {
    const compras = await Compra.find({ userId: req.params.userId });
    res.json(compras);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener historial' });
  }
});

module.exports = router;
