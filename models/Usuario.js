const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

// =============================================
// VALIDACIÓN REAL DE RUT CHILENO
// =============================================
const validarRut = (rut) => {
  if (!rut) return false;
  // Eliminar puntos, guiones y espacios
  const rutLimpio = rut.replace(/[.-]/g, '').trim();
  if (rutLimpio.length < 8) return false;
  
  // Separar cuerpo y dígito verificador
  const cuerpo = rutLimpio.slice(0, -1);
  const dvIngresado = rutLimpio.slice(-1).toUpperCase();
  
  // Calcular dígito verificador
  let suma = 0;
  let multiplo = 2;
  for (let i = cuerpo.length - 1; i >= 0; i--) {
    suma += parseInt(cuerpo[i]) * multiplo;
    multiplo = multiplo < 7 ? multiplo + 1 : 2;
  }
  const dvCalculado = 11 - (suma % 11);
  let dvEsperado;
  if (dvCalculado === 11) dvEsperado = '0';
  else if (dvCalculado === 10) dvEsperado = 'K';
  else dvEsperado = dvCalculado.toString();
  
  return dvIngresado === dvEsperado;
};

// =============================================
// ESQUEMA DE USUARIO
// =============================================
const usuarioSchema = new mongoose.Schema({
  nombre: { 
    type: String, 
    required: [true, 'Nombre es obligatorio'],
    trim: true 
  },
  rut: { 
    type: String, 
    required: [true, 'RUT es obligatorio'],
    unique: true,
    validate: {
      validator: validarRut,
      message: 'RUT inválido (debe ser formato chileno con dígito verificador)'
    }
  },
  correo: { 
    type: String, 
    required: [true, 'Correo es obligatorio'],
    unique: true,
    lowercase: true,
    match: [/.+@.+\..+/, 'Correo inválido']
  },
  telefono: { type: String },
  fechaNacimiento: { 
    type: Date, 
    required: [true, 'Fecha de nacimiento es obligatoria'],
    validate: {
      validator: (v) => v < new Date(),
      message: 'La fecha de nacimiento debe ser anterior a hoy'
    }
  },
  nacionalidad: { 
    type: String, 
    required: [true, 'Nacionalidad es obligatoria'],
    uppercase: true,
    minlength: 2,
    maxlength: 2
  },
  genero: { 
    type: String, 
    enum: {
      values: ['M', 'F', 'O'],
      message: 'Género debe ser M, F u O'
    }
  },
  direccion: {
    comuna: { type: String, required: true },
    calle: { type: String, required: true },
    numero: { type: String, required: true },
    departamento: String
  },
  contrasena: { 
    type: String, 
    required: [true, 'Contraseña es obligatoria'],
    minlength: 6
  },
  fechaRegistro: { 
    type: Date, 
    default: Date.now 
  },
  activo: { 
    type: Boolean, 
    default: true 
  }
});

// =============================================
// HOOK PRE-SAVE PARA HASHEAR CONTRASEÑA (SIN next)
// =============================================
usuarioSchema.pre('save', async function() {
  if (!this.isModified('contrasena')) return;
  try {
    const salt = await bcrypt.genSalt(10);
    this.contrasena = await bcrypt.hash(this.contrasena, salt);
  } catch (error) {
    throw error;
  }
});

module.exports = mongoose.model('Usuario', usuarioSchema);