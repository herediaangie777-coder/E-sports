# Frontend - Esports Management System

## 🚀 Estado Actual
✅ **Frontend React**: Corriendo en `http://localhost:5173/`
✅ **Backend Django**: Conectado en `http://127.0.0.1:8001/api/v1/`
✅ **Base de Datos**: SQL Server funcionando correctamente
✅ **Problema Resuelto**: Datos persistentes en frontend

## 📋 Páginas Disponibles
- **Plataformas**: Gestión completa de plataformas de gaming
- **Juegos**: Gestión de videojuegos con relación a plataformas
- **Equipos**: Gestión de equipos de esports

## 🔧 Configuración Realizada
- API URL: `http://127.0.0.1:8001/api/v1/`
- Paginación Django REST Framework: Configurada
- CORS: Habilitado para comunicación frontend-backend
- Datos: Ahora persistentes usando `response.data.results`

## 🎮 Funcionalidades
- ✅ Listar datos (GET)
- ✅ Crear nuevos registros (POST)
- ✅ Editar existentes (PUT)
- ✅ Eliminar registros (DELETE)
- ✅ Búsqueda en tiempo real
- ✅ Validación de formularios
- ✅ Mensajes de error amigables

## 🌐 Acceso
1. **Frontend**: http://localhost:5173/
2. **Backend API**: http://127.0.0.1:8001/api/v1/

## 📊 Endpoints API
- `GET /api/v1/plataformas/` - Listar plataformas
- `POST /api/v1/plataformas/` - Crear plataforma
- `PUT /api/v1/plataformas/{id}/` - Actualizar plataforma
- `DELETE /api/v1/plataformas/{id}/` - Eliminar plataforma

- `GET /api/v1/juegos/` - Listar juegos
- `POST /api/v1/juegos/` - Crear juego
- `PUT /api/v1/juegos/{id}/` - Actualizar juego
- `DELETE /api/v1/juegos/{id}/` - Eliminar juego

- `GET /api/v1/equipos/` - Listar equipos
- `POST /api/v1/equipos/` - Crear equipo
- `PUT /api/v1/equipos/{id}/` - Actualizar equipo
- `DELETE /api/v1/equipos/{id}/` - Eliminar equipo

## ✅ Sistema Completo
El proyecto está completamente funcional con:
- React + Vite (Frontend)
- Django REST Framework (Backend)
- SQL Server (Base de Datos)
- Comunicación full-stack estable
