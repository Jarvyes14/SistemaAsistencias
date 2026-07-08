const RegistroAsistencia = ({
  empleados,
  empleadoSeleccionadoId,
  onSeleccionarEmpleado,
  onRegistrarEntrada,
  onRegistrarSalida,
  procesando
}) => {
  return (
    <form className="registro-panel" onSubmit={(event) => event.preventDefault()}>
      <label htmlFor="empleado">Empleado</label>
      <div className="registro-controls">
        <select
          id="empleado"
          value={empleadoSeleccionadoId || ''}
          onChange={(event) => onSeleccionarEmpleado(Number(event.target.value))}
        >
          <option value="" disabled>
            Selecciona un empleado
          </option>
          {empleados.map((empleado) => (
            <option key={empleado.id} value={empleado.id}>
              {empleado.nombre} - {empleado.puesto}
            </option>
          ))}
        </select>

        <div className="button-group">
          <button
            className="primary-button"
            type="button"
            onClick={onRegistrarEntrada}
            disabled={!empleadoSeleccionadoId || procesando}
          >
            Registrar entrada
          </button>
          <button
            className="secondary-button"
            type="button"
            onClick={onRegistrarSalida}
            disabled={!empleadoSeleccionadoId || procesando}
          >
            Registrar salida
          </button>
        </div>
      </div>
    </form>
  );
};

export default RegistroAsistencia;

