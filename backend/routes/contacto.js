const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

const mensajeSchema = new mongoose.Schema({
  nombre: String,
  email: String,
  celular: String,
  mensaje: String,
  fecha: { type: Date, default: Date.now }
});

const Mensaje = mongoose.model('Mensaje', mensajeSchema);

router.post('/contacto', async (req, res) => {
  try {
    const nuevoMensaje = new Mensaje(req.body);
    await nuevoMensaje.save();
    res.status(201).json({ mensaje: 'Mensaje guardado' });
  } catch (error) {
    res.status(500).json({ error: 'Error al guardar el mensaje' });
  }
});

module.exports = router;
