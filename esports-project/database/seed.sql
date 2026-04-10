-- eSports Training Center Database Seed Data
-- SQL Server 2019+ Compatible

USE esports_db;
GO

-- Insertar plataformas
INSERT INTO plataformas (nombre, descripcion, fabricante, anio_lanzamiento) VALUES
(N'PlayStation 5', N'Consola de última generación de Sony', N'Sony', 2020),
(N'Xbox Series X', N'Consola de Microsoft', N'Microsoft', 2020),
(N'PC Gaming', N'Plataforma de escritorio de alto rendimiento', N'Varios', 2023);
GO

-- Insertar juegos
INSERT INTO juegos (nombre, genero, descripcion, plataforma_id, existencias) VALUES
(N'FIFA 24', N'Deportes', N'Simulador de fútbol', 1, 5),
(N'Halo Infinite', N'FPS', N'Shooter en primera persona', 2, 3),
(N'League of Legends', N'MOBA', N'Batalla en arena multijugador', 3, 10),
(N'Fortnite', N'Battle Royale', N'Juego de supervivencia', 1, 8);
GO

-- Insertar equipos
INSERT INTO equipos (nombre, nivel, juego_id, puntos_totales) VALUES
(N'Alpha Squad', N'pro', 3, 1500),
(N'Beta Force', N'avanzado', 1, 750),
(N'Gamma Team', N'principiante', 2, 50);
GO

-- Insertar usuarios
INSERT INTO usuarios (nombre, email, rol, equipo_id, puntos_totales) VALUES
(N'Carlos Gómez', N'carlos@esports.com', N'atleta', 1, 500),
(N'María López', N'maria@esports.com', N'atleta', 1, 600),
(N'Juan Pérez', N'juan@esports.com', N'arbitro', NULL, 200),
(N'Ana Torres', N'ana@esports.com', N'atleta', 2, 300),
(N'Luis Ramírez', N'luis@esports.com', N'administrativo', NULL, 0);
GO

-- Insertar trofeos
INSERT INTO trofeos (nombre, descripcion, puntos, usuario_id) VALUES
(N'Campeón Regional', N'Primer lugar torneo regional', 300, 1),
(N'MVP Temporada', N'Jugador más valioso', 250, 2),
(N'Mejor Árbitro', N'Reconocimiento arbitral', 150, 3);
GO

-- Insertar consolas
INSERT INTO consolas (nombre, plataforma_id, total_disponibles, en_uso) VALUES
(N'PS5 #001', 1, 3, 0),
(N'Xbox #001', 2, 2, 1);
GO

-- Insertar controles
INSERT INTO controles (codigo, consola_id, disponible) VALUES
(N'CTRL-PS5-001', 1, 1),
(N'CTRL-PS5-002', 1, 1),
(N'CTRL-XBX-001', 2, 0);
GO

-- Insertar sesiones
INSERT INTO sesiones (equipo_id, consola_id, estado, puntos_experiencia) VALUES
(1, 1, N'cerrada', 50),
(2, 2, N'en_curso', 0);
GO
