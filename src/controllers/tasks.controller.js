import Task from '../models/Task.js';

const ALLOWED_STATUSES = ["Pendiente", "En Progreso", "Completada"];

// ========== CRUD BÁSICO ==========

// Obtener todas las tareas
export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ 
      userId: req.userId,
      deleted: false 
    }).sort({ createdAt: -1 });
    
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Crear una tarea
export const createTask = async (req, res) => {
  try {
    const { title, description = '', status = 'Pendiente', clientId } = req.body;
    
    if (!title) return res.status(400).json({ message: "El título es requerido" });

    const task = new Task({
      title,
      description,
      userId: req.userId,
      clientId,
      status: ALLOWED_STATUSES.includes(status) ? status : 'Pendiente'
    });
    
    await task.save();
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Actualizar tarea
export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    // Validación básica de ID de MongoDB
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
        return res.status(404).json({ message: 'ID inválido' });
    }

    const task = await Task.findOne({ _id: id, userId: req.userId, deleted: false });
    if (!task) return res.status(404).json({ message: 'Tarea no encontrada' });

    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (status !== undefined && ALLOWED_STATUSES.includes(status)) {
        task.status = status;
    }
    
    await task.save();
    res.json(task);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Eliminar tarea (Soft Delete)
export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
        return res.status(404).json({ message: 'ID inválido' });
    }
    
    const task = await Task.findOneAndUpdate(
      { _id: id, userId: req.userId },
      { deleted: true },
      { new: true }
    );
    
    if (!task) return res.status(404).json({ message: 'Tarea no encontrada' });

    res.json({ message: 'Tarea eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ========== SINCRONIZACIÓN PWA ==========

export const bulksync = async (req, res) => {
  try {
    const { tasks = [] } = req.body;
    const userId = req.userId;
    const mapping = [];

    if (!tasks.length) return res.json({ mapping: [] });

    for (const t of tasks) {
      if (!t.clientId || !t.title) continue;

      let doc = await Task.findOne({ userId, clientId: t.clientId });

      if (!doc) {
        doc = await Task.create({
          userId,
          title: t.title,
          description: t.description ?? "",
          status: ALLOWED_STATUSES.includes(t.status) ? t.status : "Pendiente",
          clientId: t.clientId,
        });
      } else {
        doc.title = t.title;
        doc.description = t.description;
        doc.deleted = false;
        await doc.save();
      }

      mapping.push({ 
        clientId: t.clientId, 
        serverId: String(doc._id) 
      });
    }

    return res.json({ mapping });

  } catch (error) {
    console.error("Bulk sync error:", error);
    res.status(500).json({ message: error.message });
  }
};