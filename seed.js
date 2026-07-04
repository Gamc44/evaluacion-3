require('dotenv').config();
const mongoose = require('mongoose');
const Usuario = require('./models/Usuario');
const Pedido = require('./models/Pedido');

// Datos de ejemplo con RUTs válidos
const usuariosEjemplo = [
  {
    nombre: 'Gabriel Muñoz',
    rut: '12345678-5',
    correo: 'gabriel@correo.cl',
    telefono: '+56912345678',
    fechaNacimiento: new Date('1990-05-15'),
    nacionalidad: 'CL',
    genero: 'M',
    direccion: {
      comuna: 'Santiago',
      calle: 'Av. Libertador',
      numero: '123',
      departamento: '4to A'
    },
    contrasena: 'miClaveSegura123',
    activo: true
  },
  {
    nombre: 'María González',
    rut: '98765432-5',   // RUT válido (calculado correctamente)
    correo: 'maria@correo.cl',
    telefono: '+56998765432',
    fechaNacimiento: new Date('1985-08-20'),
    nacionalidad: 'AR',
    genero: 'F',
    direccion: {
      comuna: 'Providencia',
      calle: 'Calle Nueva',
      numero: '456',
      departamento: '2do B'
    },
    contrasena: 'otraClave456',
    activo: true
  }
];

const pedidosEjemplo = [
  {
    producto: 'Laptop Lenovo',
    cantidad: 2,
    precioTotal: 1200000
  },
  {
    producto: 'Monitor Samsung',
    cantidad: 1,
    precioTotal: 250000
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000
    });
    console.log('✅ Conectado a MongoDB');

    // Limpiar colecciones
    await Usuario.deleteMany({});
    await Pedido.deleteMany({});
    console.log('🗑️ Colecciones limpiadas');

    // Crear usuarios
    const usuariosCreados = [];
    for (const u of usuariosEjemplo) {
      const usuario = new Usuario(u);
      await usuario.save();
      usuariosCreados.push(usuario);
      console.log(`👤 Usuario creado: ${usuario.nombre} (${usuario.rut})`);
    }

    // Crear pedidos asociados a los usuarios
    for (let i = 0; i < pedidosEjemplo.length; i++) {
      const usuario = usuariosCreados[i % usuariosCreados.length];
      const pedido = new Pedido({
        usuario: usuario._id,
        producto: pedidosEjemplo[i].producto,
        cantidad: pedidosEjemplo[i].cantidad,
        precioTotal: pedidosEjemplo[i].precioTotal
      });
      await pedido.save();
      console.log(`📦 Pedido creado: ${pedido.producto} para ${usuario.nombre}`);
    }

    console.log('✅ Seed completado con éxito');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error al cargar datos:', error);
    process.exit(1);
  }
}

seed();