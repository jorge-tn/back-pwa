import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import morgan from 'morgan';
import cors from 'cors';

//importar rutas
import taskRoutes from './routes/tasks.routes.js'; 
import authRoutes from './routes/auth.routes.js';

//crear app de express
const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (req, res) =>
    res.json({ ok: true, name: 'todo-pwa-api' })
);

app.use('/api/tasks', taskRoutes);
app.use('/api/auth', authRoutes);

const { PORT = 4000, MONGO_URI } = process.env;

mongoose
  .connect(MONGO_URI)
  .then(() => {
    app.listen(PORT, () =>
      console.log(`server listening on port ${PORT}`)
    );
  })
  .catch((err) => {
    console.error('error al conectar base de datos', err);
    process.exit(1);
  });