import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js'; // Importamos tu configuración de express

const { MONGO_URI } = process.env;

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

connectDB();

export default app;