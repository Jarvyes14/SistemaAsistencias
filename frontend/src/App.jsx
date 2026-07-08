import { useEffect, useState } from 'react';
import ListaEmpleados from './components/ListaEmpleados.jsx';
import RegistroAsistencia from './components/RegistroAsistencia.jsx';
import ListaAsistencias from './components/ListaAsistencias.jsx';
import {
  getAsistenciasHoy,
  getEmpleados,
  registrarEntrada,
  registrarSalida
} from './services/api.js';

const App = () => {
  const [empleados, setEmpleados] = useState([]);
  const [asistencias, setAsistencias] = useState([]);
  const [empleadoSeleccionadoId, setEmpleadoSeleccionadoId] = useState('');
  const [mensaje, setMensaje] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [procesando, setProcesando] = useState(false);

  const empleadoSeleccionado = empleados.find(
    (empleado) => empleado.id === empleadoSeleccionadoId
  );

  const cargarDatos = async () => {
    const [empleadosData, asistenciasData] = await Promise.all([
      getEmpleados(),
      getAsistenciasHoy()
    ]);

    setEmpleados(empleadosData);
    setAsistencias(asistenciasData);

    if (!empleadoSeleccionadoId && empleadosData.length > 0) {
      setEmpleadoSeleccionadoId(empleadosData[0].id);
    }
  };

  useEffect(() => {
    const cargarInicial = async () => {
      try {
        setCargando(true);
        await cargarDatos();
      } catch (error) {
        setMensaje({ tipo: 'error', texto: error.message });
      } finally {
        setCargando(false);
      }
    };

    cargarInicial();
  }, []);

  const ejecutarRegistro = async (accion) => {
    if (!empleadoSeleccionadoId) {
      setMensaje({ tipo: 'error', texto: 'Selecciona un empleado' });
      return;
    }

    try {
      setProcesando(true);
      const respuesta =
        accion === 'entrada'
          ? await registrarEntrada(empleadoSeleccionadoId)
          : await registrarSalida(empleadoSeleccionadoId);

      await cargarDatos();
      setMensaje({ tipo: 'success', texto: respuesta.message });
    } catch (error) {
      setMensaje({ tipo: 'error', texto: error.message });
    } finally {
      setProcesando(false);
    }
  };

  return (
    <main className="app">
      <section className="top-band">
        <div>
          <h1>Sistema de Control de Asistencia</h1>
          <p className="eyebrow">Registro de entradas y salidas</p>
        </div>
        <div className="today-chip">
          {new Intl.DateTimeFormat('es-MX', {
            dateStyle: 'full'
          }).format(new Date())}
        </div>
      </section>

      {mensaje && (
        <div className={`message ${mensaje.tipo}`} role="status">
          {mensaje.texto}
        </div>
      )}

      <section className="layout">
        <aside className="side-panel">
          <div className="section-heading">
            <h2>Registrar asistencia</h2>
            <p>{empleadoSeleccionado ? empleadoSeleccionado.nombre : 'Sin empleado'}</p>
          </div>
          <RegistroAsistencia
            empleados={empleados}
            empleadoSeleccionadoId={empleadoSeleccionadoId}
            onSeleccionarEmpleado={setEmpleadoSeleccionadoId}
            onRegistrarEntrada={() => ejecutarRegistro('entrada')}
            onRegistrarSalida={() => ejecutarRegistro('salida')}
            procesando={procesando}
          />
        </aside>

        <section className="content-panel">
          <div className="section-heading">
            <h2>Empleados</h2>
            <p>Estado actual</p>
          </div>
          {cargando ? (
            <p className="empty-state">Cargando empleados...</p>
          ) : (
            <ListaEmpleados
              empleados={empleados}
              asistencias={asistencias}
              empleadoSeleccionadoId={empleadoSeleccionadoId}
              onSeleccionar={setEmpleadoSeleccionadoId}
            />
          )}
        </section>
      </section>

      <section className="content-panel full-width">
        <div className="section-heading">
          <h2>Asistencias de hoy</h2>
          <p>Registros del dia</p>
        </div>
        {cargando ? (
          <p className="empty-state">Cargando asistencias...</p>
        ) : (
          <ListaAsistencias asistencias={asistencias} />
        )}
      </section>
    </main>
  );
};

export default App;
