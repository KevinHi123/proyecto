const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = require('express').Router();
const passport = require('passport');

const SECRET = process.env.JWT_SECRET;


router.get('/logout', (req, res) => {
  req.logout(() => {
    res.redirect('/');
  });
});

module.exports = router;


router.post('/register', async (req, res) => {
  const { nombre, email, password } = req.body;
  const existe = await User.findOne({ email });
  if (existe) return res.status(400).json({ error: 'Ya existe un usuario con ese correo' });

  const hashed = await bcrypt.hash(password, 10);
  const nuevo = new User({ nombre, email, password: hashed });
  await nuevo.save();

  const token = jwt.sign({ id: nuevo._id, rol: nuevo.rol }, SECRET);
  res.json({ token, usuario:{uid: nuevo._id, nombre:nuevo.nombre, email:nuevo.email,rol:nuevo.rol} });
});


router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const usuario = await User.findOne({ email });
  if (!usuario) return res.status(404).json({ error: 'No encontrado' });

  const valido = await bcrypt.compare(password, usuario.password || '');
  if (!valido) return res.status(401).json({ error: 'Contraseña incorrecta' });

  const token = jwt.sign({ id: usuario._id, rol: usuario.rol }, SECRET);
  res.json({ token, usuario: {uid: usuario._id,nombre: usuario.nombre,email: usuario.email,rol: usuario.rol
  } });
});
