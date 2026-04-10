-- eSports Training Center Database Schema
-- SQL Server 2019+ Compatible

IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = 'esports_db')
    CREATE DATABASE esports_db;
GO
USE esports_db;
GO

-- Tabla: plataformas
CREATE TABLE plataformas (
    id INT IDENTITY(1,1) PRIMARY KEY,
    nombre NVARCHAR(100) NOT NULL,
    descripcion NVARCHAR(255) NULL,
    fabricante NVARCHAR(100) NULL,
    anio_lanzamiento INT NULL
);
GO

-- Tabla: juegos
CREATE TABLE juegos (
    id INT IDENTITY(1,1) PRIMARY KEY,
    nombre NVARCHAR(100) NOT NULL,
    genero NVARCHAR(100) NULL,
    descripcion NVARCHAR(MAX) NULL,
    plataforma_id INT NULL,
    existencias INT DEFAULT 0,
    CONSTRAINT FK_juegos_plataforma FOREIGN KEY (plataforma_id) REFERENCES plataformas(id) ON DELETE SET NULL
);
GO

-- Tabla: equipos
CREATE TABLE equipos (
    id INT IDENTITY(1,1) PRIMARY KEY,
    nombre NVARCHAR(100) NOT NULL,
    nivel NVARCHAR(20) DEFAULT 'principiante',
    juego_id INT NULL,
    puntos_totales INT DEFAULT 0,
    fecha_creacion DATETIME2 DEFAULT GETDATE(),
    CONSTRAINT FK_equipos_juego FOREIGN KEY (juego_id) REFERENCES juegos(id) ON DELETE SET NULL
);
GO

-- Tabla: usuarios
CREATE TABLE usuarios (
    id INT IDENTITY(1,1) PRIMARY KEY,
    nombre NVARCHAR(100) NOT NULL,
    email NVARCHAR(255) NOT NULL UNIQUE,
    rol NVARCHAR(20) DEFAULT 'atleta',
    equipo_id INT NULL,
    puntos_totales INT DEFAULT 0,
    fecha_registro DATETIME2 DEFAULT GETDATE(),
    CONSTRAINT FK_usuarios_equipo FOREIGN KEY (equipo_id) REFERENCES equipos(id) ON DELETE SET NULL
);
GO

-- Tabla: trofeos
CREATE TABLE trofeos (
    id INT IDENTITY(1,1) PRIMARY KEY,
    nombre NVARCHAR(100) NOT NULL,
    descripcion NVARCHAR(MAX) NULL,
    puntos INT DEFAULT 0,
    usuario_id INT NULL,
    fecha_otorgado DATETIME2 DEFAULT GETDATE(),
    CONSTRAINT FK_trofeos_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL
);
GO

-- Tabla: consolas
CREATE TABLE consolas (
    id INT IDENTITY(1,1) PRIMARY KEY,
    nombre NVARCHAR(100) NOT NULL,
    plataforma_id INT NULL,
    total_disponibles INT DEFAULT 0,
    en_uso BIT DEFAULT 0,
    CONSTRAINT FK_consolas_plataforma FOREIGN KEY (plataforma_id) REFERENCES plataformas(id) ON DELETE SET NULL
);
GO

-- Tabla: controles
CREATE TABLE controles (
    id INT IDENTITY(1,1) PRIMARY KEY,
    codigo NVARCHAR(50) NOT NULL UNIQUE,
    consola_id INT NULL,
    disponible BIT DEFAULT 1,
    CONSTRAINT FK_controles_consola FOREIGN KEY (consola_id) REFERENCES consolas(id) ON DELETE SET NULL
);
GO

-- Tabla: sesiones
CREATE TABLE sesiones (
    id INT IDENTITY(1,1) PRIMARY KEY,
    equipo_id INT NULL,
    consola_id INT NULL,
    estado NVARCHAR(20) DEFAULT 'programada',
    hora_inicio DATETIME2 NULL,
    hora_fin DATETIME2 NULL,
    motivo_cancelacion NVARCHAR(MAX) NULL,
    puntos_experiencia INT DEFAULT 0,
    CONSTRAINT FK_sesiones_equipo FOREIGN KEY (equipo_id) REFERENCES equipos(id) ON DELETE SET NULL,
    CONSTRAINT FK_sesiones_consola FOREIGN KEY (consola_id) REFERENCES consolas(id) ON DELETE SET NULL
);
GO

-- Índices para mejorar rendimiento
CREATE INDEX IX_juegos_plataforma ON juegos(plataforma_id);
GO
CREATE INDEX IX_equipos_juego ON equipos(juego_id);
GO
CREATE INDEX IX_usuarios_equipo ON usuarios(equipo_id);
GO
CREATE INDEX IX_trofeos_usuario ON trofeos(usuario_id);
GO
CREATE INDEX IX_consolas_plataforma ON consolas(plataforma_id);
GO
CREATE INDEX IX_controles_consola ON controles(consola_id);
GO
CREATE INDEX IX_sesiones_equipo ON sesiones(equipo_id);
GO
CREATE INDEX IX_sesiones_consola ON sesiones(consola_id);
GO
