import "dotenv/config";
import mongoose from 'mongoose';
import app from "./app.js";

const { PORT = 4000, MONGO_URI } = process.env;

mongoose.connect(MONGO_URI, { dbName: 'PWA_todo' })
  .then(() => {
    console.log('✅ Local: Conectado a MongoDB');
    app.listen(PORT, () => console.log(`🚀 API local en http://localhost:${PORT}`));
  })
  .catch(err => console.log(err));