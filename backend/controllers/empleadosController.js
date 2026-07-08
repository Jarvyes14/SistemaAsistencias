const pool = require('../config/db');

const getEmpleados = async (req, res, next) => {
  try {
    const [empleados] = await pool.query(
      'SELECT id, nombre, puesto FROM empleados ORDER BY nombre ASC'
    );

    res.json(empleados);
  } catch (error) {
    next(error);
  }
};

module.exports = { getEmpleados };

