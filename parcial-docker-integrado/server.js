const express = require('express');
const { Pool } = require('pg');
const app = express();
const PORT = 3000;

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: 5432,
});

const estudiante = {
  nombre: 'Yeimi Garcia',
  carrera: 'Ingenieria en sistemas',
  asignatura: 'Implantacion de sistema'
};

app.get('/', (req, res) => {
  res.json(estudiante);
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

app.get('/db-test', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({
      status: 'Conexión exitosa',
      db_time: result.rows[0].now,
    });
  } catch (error) {
    console.error('Error al conectar con la BD:', error);
    res.status(500).json({
      status: 'Error en la conexión a la BD',
      error: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
