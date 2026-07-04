require('dotenv').config();
const mongoose = require('mongoose');

console.log('MONGO_URI:', process.env.MONGO_URI); // verifica que se muestra correctamente

const uri = process.env.MONGO_URI;
if (!uri) {
  console.error('❌ La variable MONGO_URI no está definida en .env');
  process.exit(1);
}

mongoose.connect(uri, {
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 5000,
  connectTimeoutMS: 5000
})
.then(() => {
  console.log('✅ Conexión exitosa a MongoDB Atlas');
  process.exit(0);
})
.catch(err => {
  console.error('❌ Error de conexión:', err.message);
  process.exit(1);
});