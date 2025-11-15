const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const passport = require('passport');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
require('dotenv').config();

const app = express();

// Serializar sesión
passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser(async (id, done) => {
  const user = await require('./models/User').findById(id);
  done(null, user);
});

// Middleware
app.use(cors({ origin: 'http://localhost:4200', credentials: true }));
app.use(express.json());
app.use(session({ secret: 'clave', resave: false, saveUninitialized: false }));
app.use(passport.initialize());
app.use(passport.session());

// ==== 🔽 Subida de imágenes con multer ====
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // carpeta local donde se guardan
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });

// Ruta para subir imágenes
app.post('/upload', upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).send('No se subió ninguna imagen');
  res.json({ imageUrl: `http://localhost:3000/uploads/${req.file.filename}` });
});

// Carpeta estática para mostrar imágenes
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ==== 🔽 Rutas del proyecto ====

const userRoutes = require('./routes/user.routes');
const orderRoutes = require('./routes/order.routes');
const authRoutes = require('./routes/auth');
const comprasRoutes = require('./routes/compras');
const contactoRoutes = require('./routes/contacto');

app.use('/auth', require('./routes/auth'));
app.use('/api/users', userRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/compras', comprasRoutes);
app.use('/api', contactoRoutes);

// ==== 🔽 Arranque del servidor ====
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => {
    console.log('Conectado a MongoDB');
    app.listen(3000, () => console.log('Servidor corriendo en http://localhost:3000'));
  })
  .catch(err => console.error(err));

module.exports = app;
