const express = require('express');
const router = express.Router();
const pool = require('../db');

// Middleware para validar datos de entrada
function validateTask(task) {
  if (!task.title || !task.description || !['Alta', 'Media', 'Baja'].includes(task.priority)) {
    throw new Error('Datos inválidos: tarea debe tener título, descripción y prioridad válida.');
  }
}

// Registrar una nueva tarea
router.post('/tasks', async (req, res) => {
  try {
    const { title, description, priority } = req.body;
    validateTask({ title, description, priority });

    const result = await pool.query('INSERT INTO tasks (title, description, priority) VALUES ($1, $2, $3) RETURNING *', [title, description, priority]);
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: error.message });
  }
});

// Listar todas las tareas
router.get('/tasks', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM tasks ORDER BY id DESC');
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al consultar tareas' });
  }
});

module.exports = router;