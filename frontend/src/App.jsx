import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [tasks, setTasks] = useState([]);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [taskPriority, setTaskPriority] = useState('Baja');

  const API_URL = 'http://localhost:3001/api/tasks';

  // Obtener tareas del servidor
  const fetchTasks = async () => {
    try {
      const response = await axios.get(API_URL);
      setTasks(response.data);
    } catch (error) {
      console.error('Error al obtener las tareas:', error);
    }
  };

  // Cargar tareas al montar el componente
  useEffect(() => {
    fetchTasks();
  }, []);

  // Manejar el envío del formulario
  const handleAddTask = async (e) => {
    e.preventDefault();

    if (!taskTitle || !taskDescription || !taskPriority) {
      alert('Por favor, rellene todos los campos.');
      return;
    }

    try {
      await axios.post(API_URL, { 
        title: taskTitle, 
        description: taskDescription, 
        priority: taskPriority 
      });
      
      // Limpiar el formulario
      setTaskTitle('');
      setTaskDescription('');
      setTaskPriority('Baja');
      
      // Refrescar la lista de tareas
      fetchTasks();
    } catch (error) {
      console.error(error);
      alert('Error al añadir tarea');
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Gestor de Tareas</h1>
      
      {/* Formulario de registro */}
      <form onSubmit={handleAddTask} style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '40px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>Título:</label>
          <input 
            type="text" 
            value={taskTitle} 
            onChange={(e) => setTaskTitle(e.target.value)}
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>Descripción:</label>
          <textarea 
            value={taskDescription} 
            onChange={(e) => setTaskDescription(e.target.value)}
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box', minHeight: '60px' }}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>Prioridad:</label>
          <select 
            value={taskPriority} 
            onChange={(e) => setTaskPriority(e.target.value)}
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          >
            <option value="Baja">Baja</option>
            <option value="Media">Media</option>
            <option value="Alta">Alta</option>
          </select>
        </div>

        <button type="submit" style={{ padding: '10px', backgroundColor: '#007bff', color: '#fff', border: 'none', cursor: 'pointer' }}>
          Registrar Tarea
        </button>
      </form>

      {/* Lista de tareas */}
      <h2>Tareas Pendientes</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {tasks.length === 0 ? (
          <p>No hay tareas registradas de momento.</p>
        ) : (
          tasks.map((task) => (
            <div key={task.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '4px', backgroundColor: '#fafafa' }}>
              <h3 style={{ margin: '0 0 8px 0' }}>{task.title}</h3>
              <p style={{ margin: '0 0 12px 0', color: '#555' }}>{task.description}</p>
              <span style={{ 
                padding: '4px 8px', 
                borderRadius: '3px', 
                fontSize: '12px', 
                fontWeight: 'bold', 
                color: '#fff',
                backgroundColor: task.priority === 'Alta' ? '#d9534f' : task.priority === 'Media' ? '#f0ad4e' : '#5cb85c'
              }}>
                Prioridad: {task.priority}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;