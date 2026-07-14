const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false // Requisito para Neon u otros servicios PostgreSQL en la nube
  }
});

// Corrección: Crear tabla 'tasks' en lugar de 'items'
pool.query(`
  CREATE TABLE IF NOT EXISTS tasks (
    id SERIAL PRIMARY KEY, 
    title VARCHAR(255) NOT NULL, 
    description TEXT, 
    priority VARCHAR(10) NOT NULL
  )
`, (err) => {
  if (err) {
    console.error('Error al verificar o crear la tabla tasks:', err);
  } else {
    console.log('Tabla tasks verificada/creada correctamente');
  }
});

module.exports = pool;