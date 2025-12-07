import express from 'express';
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  bulksync
} from '../controllers/tasks.controller.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// Rutas básicas CRUD
router.get('/', auth, getTasks);
router.post('/', auth, createTask);
router.put('/:id', auth, updateTask);
router.delete('/:id', auth, deleteTask);

// Ruta para sincronización PWA
router.post('/bulksync', auth, bulksync);

// NOTA: Se eliminaron las rutas '/client/:clientId' y '/find/:id' 
// porque el Frontend ya no las utiliza y se quitaron del controlador.

export default router;