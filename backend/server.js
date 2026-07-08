const express = require('express');
const cors = require('cors');
require('dotenv').config();

const healthRoutes = require('./routes/healthRoutes');
const empleadosRoutes = require('./routes/empleadosRoutes');
const asistenciasRoutes = require('./routes/asistenciasRoutes');

const app = express();
const port = process.env.PORT || 3001;
const frontendUrl = process.env.FRONTEND_URL || '*';
const allowedOrigins =
  frontendUrl === '*'
    ? true
    : frontendUrl.split(',').map((origin) => origin.trim());

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

app.use('/api/health', healthRoutes);
app.use('/api/empleados', empleadosRoutes);
app.use('/api/asistencias', asistenciasRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada' });
});

app.use((err, req, res, next) => {
  console.error(err);

  if (err.code === 'ECONNREFUSED') {
    return res.status(503).json({
      message: 'No se pudo conectar con MySQL. Verifica que el servidor MySQL este iniciado y que las credenciales del archivo .env sean correctas.'
    });
  }

  res.status(500).json({ message: 'Error interno del servidor' });
});

app.listen(port, () => {
  console.log(`API escuchando en http://localhost:${port}`);
});
