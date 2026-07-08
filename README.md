# Sistema de Control de Asistencia

Aplicación Full Stack para registrar entradas y salidas de empleados, consultar asistencias del día y controlar reglas de negocio desde una API Node.js + Express con MySQL.

## Estructura

```text
.
├── backend
│   ├── config
│   ├── controllers
│   ├── routes
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── database
│   └── asistencia_db.sql
└── frontend
    ├── src
    │   ├── components
    │   ├── services
    │   ├── App.jsx
    │   └── main.jsx
    ├── .env.example
    ├── index.html
    └── package.json
```

## Requisitos

- Node.js 18 o superior
- MySQL 8 o compatible
- npm

## Base de datos

Ejecuta el script SQL desde la raiz del proyecto:

```bash
mysql -u root -p < database/asistencia_db.sql
```

El script crea la base de datos `asistencia_db`, las tablas `empleados` y `asistencias`, y agrega 5 empleados de prueba.

## Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Si usas Windows PowerShell y no tienes `cp`, puedes crear el archivo con:

```powershell
Copy-Item .env.example .env
```

Edita `backend/.env` si tu usuario, password o puerto de MySQL son distintos.

API por defecto:

```text
http://localhost:3001
```

Endpoints:

```text
GET  /api/health
GET  /api/empleados
GET  /api/asistencias/hoy
POST /api/asistencias/entrada
POST /api/asistencias/salida
```

Ejemplo de body para entrada o salida:

```json
{
  "empleado_id": 1
}
```

## Frontend

En otra terminal:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

En PowerShell:

```powershell
Copy-Item .env.example .env
```

Aplicación por defecto:

```text
http://localhost:5173
```

## Reglas implementadas

- Un empleado no puede registrar dos entradas seguidas.
- No se puede registrar una salida sin una entrada pendiente.
- Solo puede existir una asistencia abierta por empleado por día.
- Al registrar salida se calcula `horas_trabajadas` automáticamente.
- Las operaciones inválidas responden con `409 Conflict`.

## Notas

- El frontend actualiza empleados y asistencias después de cada registro.
- Los mensajes de éxito y error se muestran sin recargar la página.
- La conexión a MySQL usa `mysql2/promise`, variables de entorno con `dotenv` y CORS configurado para Vite.
