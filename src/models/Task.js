import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true,
    default: ''
  },
  status: {
    type: String,
    enum: ['Pendiente', 'En Progreso', 'Completada'],
    default: 'Pendiente'
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // ESTO ES LO NUEVO:
  clientId: {
    type: String,

    sparse: true,  // Permite que haya varios documentos sin clientId (null), pero si tiene valor, debe ser único
    unique: true   // Asegura que no haya dos tareas con el mismo ID temporal
  },
  deleted: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Índice compuesto opcional: Para asegurar que el clientId es único POR USUARIO (mejor práctica)
taskSchema.index({ userId: 1, clientId: 1 }, { unique: true, sparse: true });

export default mongoose.model('Task', taskSchema);