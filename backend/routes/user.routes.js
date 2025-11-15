const express = require('express');
const router = express.Router();
const User = require('../models/User');


router.post('/registro', async (req, res) => {
  let usuario = await User.findOne({ uid: req.body.uid });
  if (!usuario) {
    usuario = new User(req.body);
    await usuario.save();
  }
  res.json(usuario);
});

router.get('/uid/:uid', async (req, res) => {
  const usuario = await User.findOne({ uid: req.params.uid });
  res.json(usuario);
});


router.post('/register', async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.json(user);
});


router.get('/:id', async (req, res) => {
  const user = await User.findById(req.params.id).populate('purchases.productId');
  res.json(user);
});

module.exports = router;
