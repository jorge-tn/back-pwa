import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js'; // Importamos tu configuración de express

const { MONGO_URI } = process.env;

// Conectamos a la BD. 
// Usamos una promesa para asegurar que Vercel espere la conexión.
const connectDB = async () => {
  if (mongoose.connection.readyState === 0) {
    try {
      await mongoose.connect(MONGO_URI, { dbName: 'PWA_todo' });
      console.log('✅ (Vercel) Conectado a MongoDB');
    } catch (error) {
      console.error('❌ Error conectando a MongoDB', error);
    }
  }
};

// Ejecutamos la conexión
connectDB();

// Exportamos la app para que Vercel la convierta en "Serverless Function"
export default app;