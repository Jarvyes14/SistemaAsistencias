const ListaEmpleados = ({ empleados, asistencias, empleadoSeleccionadoId, onSeleccionar }) => {
  const empleadosDentro = new Set(
    asistencias
      .filter((asistencia) => !asistencia.hora_salida)
      .map((asistencia) => asistencia.empleado_id)
  );

  if (empleados.length === 0) {
    return <p className="empty-state">No hay empleados registrados.</p>;
  }

  return (
    <div className="table-shell">
      <table>
        <thead>
          <tr>
            <th>Empleado</th>
            <th>Puesto</th>
            <th>Estado</th>
            <th>Accion</th>
          </tr>
        </thead>
        <tbody>
          {empleados.map((empleado) => {
            const estaDentro = empleadosDentro.has(empleado.id);
            const seleccionado = empleadoSeleccionadoId === empleado.id;

            return (
              <tr key={empleado.id} className={seleccionado ? 'selected-row' : ''}>
                <td>{empleado.nombre}</td>
                <td>{empleado.puesto}</td>
                <td>
                  <span className={`status-pill ${estaDentro ? 'inside' : 'outside'}`}>
                    {estaDentro ? 'Dentro' : 'Fuera'}
                  </span>
                </td>
                <td>
                  <button
                    className="ghost-button"
                    type="button"
                    onClick={() => onSeleccionar(empleado.id)}
                  >
                    Seleccionar
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ListaEmpleados;
