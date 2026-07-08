const express = require('express');
const { getEmpleados } = require('../controllers/empleadosController');

const router = express.Router();

router.get('/', getEmpleados);

module.exports = router;

