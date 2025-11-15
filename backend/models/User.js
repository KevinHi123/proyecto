const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  uid: String,
  name: String,
  email: { type: String, required: true, unique:true},
  password: String, 
  authType: {type: String, enum: ['local'], default: 'local'},
  rol: { type: String, enum: ['admin', 'cliente'], default: 'cliente'},
  provider: String, 
  purchases: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      date: Date
    }
  ]
});

module.exports = mongoose.model('User', UserSchema);
