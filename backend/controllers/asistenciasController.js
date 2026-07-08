const pool = require('../config/db');

const validarEmpleadoId = (empleadoId) => {
  const id = Number(empleadoId);
  return Number.isInteger(id) && id > 0 ? id : null;
};

const buscarEmpleado = async (empleadoId) => {
  const [empleados] = await pool.query(
    'SELECT id, nombre, puesto FROM empleados WHERE id = ?',
    [empleadoId]
  );

  return empleados[0];
};

const buscarAsistenciaAbiertaHoy = async (empleadoId) => {
  const [asistencias] = await pool.query(
    `SELECT id, empleado_id, fecha, hora_entrada
     FROM asistencias
     WHERE empleado_id = ? AND fecha = CURDATE() AND hora_salida IS NULL
     LIMIT 1`,
    [empleadoId]
  );

  return asistencias[0];
};

const buscarAsistenciaAbierta = async (empleadoId) => {
  const [asistencias] = await pool.query(
    `SELECT id, empleado_id, fecha, hora_entrada
     FROM asistencias
     WHERE empleado_id = ? AND hora_salida IS NULL
     ORDER BY fecha DESC, hora_entrada DESC
     LIMIT 1`,
    [empleadoId]
  );

  return asistencias[0];
};

const getAsistenciasHoy = async (req, res, next) => {
  try {
    const [asistencias] = await pool.query(
      `SELECT
        a.id,
        a.empleado_id,
        e.nombre,
        e.puesto,
        DATE_FORMAT(a.fecha, '%Y-%m-%d') AS fecha,
        TIME_FORMAT(a.hora_entrada, '%H:%i:%s') AS hora_entrada,
        TIME_FORMAT(a.hora_salida, '%H:%i:%s') AS hora_salida,
        a.horas_trabajadas,
        CASE
          WHEN a.hora_salida IS NULL THEN 'Dentro'
          ELSE 'Fuera'
        END AS estado
      FROM asistencias a
      INNER JOIN empleados e ON e.id = a.empleado_id
      WHERE a.fecha = CURDATE()
      ORDER BY a.hora_entrada DESC, a.id DESC`
    );

    res.json(asistencias);
  } catch (error) {
    next(error);
  }
};

const registrarEntrada = async (req, res, next) => {
  try {
    const empleadoId = validarEmpleadoId(req.body.empleado_id);

    if (!empleadoId) {
      return res.status(400).json({ message: 'empleado_id es obligatorio y debe ser un entero positivo' });
    }

    const empleado = await buscarEmpleado(empleadoId);

    if (!empleado) {
      return res.status(404).json({ message: 'Empleado no encontrado' });
    }

    const asistenciaAbierta = await buscarAsistenciaAbierta(empleadoId);

    if (asistenciaAbierta) {
      return res.status(409).json({
        message: 'El empleado ya tiene una entrada pendiente de salida'
      });
    }

    const [resultado] = await pool.query(
      `INSERT INTO asistencias (empleado_id, fecha, hora_entrada)
       VALUES (?, CURDATE(), CURTIME())`,
      [empleadoId]
    );

    const [asistencias] = await pool.query(
      `SELECT
        a.id,
        a.empleado_id,
        e.nombre,
        e.puesto,
        DATE_FORMAT(a.fecha, '%Y-%m-%d') AS fecha,
        TIME_FORMAT(a.hora_entrada, '%H:%i:%s') AS hora_entrada,
        TIME_FORMAT(a.hora_salida, '%H:%i:%s') AS hora_salida,
        a.horas_trabajadas,
        'Dentro' AS estado
      FROM asistencias a
      INNER JOIN empleados e ON e.id = a.empleado_id
      WHERE a.id = ?`,
      [resultado.insertId]
    );

    res.status(201).json({
      message: 'Entrada registrada correctamente',
      asistencia: asistencias[0]
    });
  } catch (error) {
    next(error);
  }
};

const registrarSalida = async (req, res, next) => {
  try {
    const empleadoId = validarEmpleadoId(req.body.empleado_id);

    if (!empleadoId) {
      return res.status(400).json({ message: 'empleado_id es obligatorio y debe ser un entero positivo' });
    }

    const empleado = await buscarEmpleado(empleadoId);

    if (!empleado) {
      return res.status(404).json({ message: 'Empleado no encontrado' });
    }

    const asistenciaAbierta = await buscarAsistenciaAbiertaHoy(empleadoId);

    if (!asistenciaAbierta) {
      return res.status(409).json({
        message: 'El empleado no tiene una entrada pendiente de salida para hoy'
      });
    }

    await pool.query(
      `UPDATE asistencias
       SET
        hora_salida = CURTIME(),
        horas_trabajadas = ROUND(TIMESTAMPDIFF(MINUTE, TIMESTAMP(fecha, hora_entrada), NOW()) / 60, 2)
       WHERE id = ?`,
      [asistenciaAbierta.id]
    );

    const [asistencias] = await pool.query(
      `SELECT
        a.id,
        a.empleado_id,
        e.nombre,
        e.puesto,
        DATE_FORMAT(a.fecha, '%Y-%m-%d') AS fecha,
        TIME_FORMAT(a.hora_entrada, '%H:%i:%s') AS hora_entrada,
        TIME_FORMAT(a.hora_salida, '%H:%i:%s') AS hora_salida,
        a.horas_trabajadas,
        'Fuera' AS estado
      FROM asistencias a
      INNER JOIN empleados e ON e.id = a.empleado_id
      WHERE a.id = ?`,
      [asistenciaAbierta.id]
    );

    res.json({
      message: 'Salida registrada correctamente',
      asistencia: asistencias[0]
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAsistenciasHoy,
  registrarEntrada,
  registrarSalida
};
