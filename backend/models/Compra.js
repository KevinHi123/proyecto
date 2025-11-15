const mongoose = require('mongoose');

const compraSchema = new mongoose.Schema({
  userId: String,
  productos: [
    {
      name: String,
      price: Number,
      category: String,
      gender: String,
      imageUrl: String
    }
  ],
  fecha: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Compra', compraSchema);
