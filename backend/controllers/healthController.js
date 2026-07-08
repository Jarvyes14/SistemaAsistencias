const getHealth = (req, res) => {
  res.json({
    ok: true,
    message: 'API del Sistema de Control de Asistencia funcionando',
    timestamp: new Date().toISOString()
  });
};

module.exports = { getHealth };

