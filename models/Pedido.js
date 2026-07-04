const mongoose = require('mongoose');

const pedidoSchema = new mongoose.Schema({
  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario',
    required: [true, 'El usuario es obligatorio']
  },
  producto: {
    type: String,
    required: [true, 'El producto es obligatorio'],
    trim: true
  },
  cantidad: {
    type: Number,
    required: [true, 'La cantidad es obligatoria'],
    min: [1, 'La cantidad debe ser al menos 1']
  },
  precioTotal: {
    type: Number,
    required: [true, 'El precio total es obligatorio'],
    min: [0, 'El precio total no puede ser negativo']
  },
  fechaPedido: {
    type: Date,
    default: Date.now
  },
  // Opcional: si quieres agregar estado del pedido
  estado: {
    type: String,
    enum: ['Pendiente', 'Enviado', 'Entregado', 'Cancelado'],
    default: 'Pendiente'
  }
}, {
  timestamps: true // agrega createdAt y updatedAt automáticamente
});

// Índice para búsquedas rápidas por usuario
pedidoSchema.index({ usuario: 1 });

module.exports = mongoose.model('Pedido', pedidoSchema);