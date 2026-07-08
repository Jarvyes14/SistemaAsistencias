const formatearHoras = (horas) => {
  if (horas === null || horas === undefined) {
    return '-';
  }

  return `${Number(horas).toFixed(2)} h`;
};

const ListaAsistencias = ({ asistencias }) => {
  if (asistencias.length === 0) {
    return <p className="empty-state">Todavía no hay asistencias registradas hoy.</p>;
  }

  return (
    <div className="table-shell">
      <table>
        <thead>
          <tr>
            <th>Empleado</th>
            <th>Puesto</th>
            <th>Entrada</th>
            <th>Salida</th>
            <th>Horas</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {asistencias.map((asistencia) => (
            <tr key={asistencia.id}>
              <td>{asistencia.nombre}</td>
              <td>{asistencia.puesto}</td>
              <td>{asistencia.hora_entrada}</td>
              <td>{asistencia.hora_salida || '-'}</td>
              <td>{formatearHoras(asistencia.horas_trabajadas)}</td>
              <td>
                <span className={`status-pill ${asistencia.hora_salida ? 'outside' : 'inside'}`}>
                  {asistencia.hora_salida ? 'Fuera' : 'Dentro'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListaAsistencias;

