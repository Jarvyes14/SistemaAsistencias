const express = require('express');
const {
  getAsistenciasHoy,
  registrarEntrada,
  registrarSalida
} = require('../controllers/asistenciasController');

const router = express.Router();

router.get('/hoy', getAsistenciasHoy);
router.post('/entrada', registrarEntrada);
router.post('/salida', registrarSalida);

module.exports = router;

