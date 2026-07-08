CREATE DATABASE IF NOT EXISTS asistencia_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE asistencia_db;

DROP TABLE IF EXISTS asistencias;
DROP TABLE IF EXISTS empleados;

CREATE TABLE empleados (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  puesto VARCHAR(100) NOT NULL
);

CREATE TABLE asistencias (
  id INT AUTO_INCREMENT PRIMARY KEY,
  empleado_id INT NOT NULL,
  fecha DATE NOT NULL,
  hora_entrada TIME NOT NULL,
  hora_salida TIME NULL,
  horas_trabajadas DECIMAL(5,2) NULL,
  CONSTRAINT fk_asistencias_empleados
    FOREIGN KEY (empleado_id)
    REFERENCES empleados(id)
    ON DELETE CASCADE,
  INDEX idx_asistencias_empleado_fecha (empleado_id, fecha),
  INDEX idx_asistencias_fecha (fecha)
);

INSERT INTO empleados (nombre, puesto) VALUES
  ('Ana Martinez', 'Gerente de Operaciones'),
  ('Carlos Gomez', 'Desarrollador Backend'),
  ('Lucia Hernandez', 'Analista de Recursos Humanos'),
  ('Miguel Torres', 'Soporte Tecnico'),
  ('Sofia Ramirez', 'Disenadora UX');

