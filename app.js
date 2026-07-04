require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const usuarioRoutes = require('./routes/usuarioRoutes');
const pedidoRoutes = require('./routes/pedidoRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

// =============================================
// RUTAS PARA VISTAS (HTML)
// =============================================

// Página de inicio
app.get('/', (req, res) => {
  res.render('index');
});

// Formulario para crear usuario
app.get('/usuario/nuevo', (req, res) => {
  res.render('crearUsuario');
});

// Formulario para crear pedido (necesita lista de usuarios)
app.get('/pedido/nuevo', async (req, res) => {
  try {
    const Usuario = require('./models/Usuario');
    const usuarios = await Usuario.find();
    res.render('crearPedido', { usuarios });
  } catch (error) {
    res.status(500).send('Error al cargar usuarios: ' + error.message);
  }
});

// =============================================
// RUTAS DE API
// =============================================
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/pedidos', pedidoRoutes);

// =============================================
// CONEXIÓN A MONGODB Y ARRANQUE DEL SERVIDOR
// =============================================
mongoose.connect(process.env.MONGO_URI, {
  serverSelectionTimeoutMS: 30000,
  socketTimeoutMS: 45000,
  connectTimeoutMS: 30000
})
  .then(() => {
    console.log('✅ Conectado a MongoDB Atlas');
    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌ Error de conexión a MongoDB:', err.message);
    process.exit(1);
  });