# 🎮 Esports Management System

## 🚀 Estado del Proyecto
✅ **Frontend React**: Funcionando en `http://localhost:5173/`
✅ **Backend Django**: Funcionando en `http://127.0.0.1:8001/api/v1/`
✅ **Base de Datos**: SQL Server conectado y operativo
✅ **Proyecto Limpio**: Archivos innecesarios eliminados

## 📁 Estructura Final del Proyecto

```
esports-project/
├── backend/                    # Django REST API
│   ├── api/                   # Modelos y Views
│   ├── custom_db_backend/       # Backend personalizado SQL Server
│   ├── esports/                # Configuración Django
│   ├── manage.py               # Gestión Django
│   ├── requirements.txt        # Dependencias Python
│   └── .env                   # Variables de entorno
├── frontend/                   # React + Vite
│   ├── src/                   # Código fuente React
│   │   ├── api/             # Configuración Axios
│   │   ├── components/       # Componentes reutilizables
│   │   └── pages/           # Páginas principales
│   ├── package.json           # Dependencias Node.js
│   └── .env                  # Variables de entorno
└── database/                   # Scripts SQL Server
    ├── schema.sql            # Estructura BD
    └── seed.sql              # Datos iniciales
```

## 🎯 Funcionalidades Completas

### Frontend (React)
- ✅ Gestión de Plataformas
- ✅ Gestión de Juegos  
- ✅ Gestión de Equipos
- ✅ Búsqueda en tiempo real
- ✅ Formularios con validación
- ✅ Mensajes de error amigables

### Backend (Django + SQL Server)
- ✅ API REST completa
- ✅ Endpoints CRUD para todos los modelos
- ✅ Paginación configurada
- ✅ CORS habilitado
- ✅ Conexión SQL Server estable

### Base de Datos (SQL Server)
- ✅ Tablas creadas correctamente
- ✅ Datos iniciales insertados
- ✅ Relaciones funcionando
- ✅ Persistencia de datos

## 🌐 URLs de Acceso

### Desarrollo
- **Frontend**: http://localhost:5173/
- **Backend API**: http://127.0.0.1:8001/api/v1/

### Endpoints API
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

## 🚀 Comandos de Ejecución

### Backend
```bash
cd backend
python manage.py runserver 0.0.0.0:8001
```

### Frontend
```bash
cd frontend
npm run dev
```

## ✅ Proyecto Completo y Limpio

El sistema está completamente funcional con:
- **React + Vite** - Frontend moderno
- **Django REST Framework** - API robusta
- **SQL Server** - Base de datos empresarial
- **Código Limpio** - Sin archivos innecesarios

**¡Listo para producción!** 🎉
```

### Opción B - PIP
```bash
cd backend
python -m venv .venv
# Windows:
.venv\Scripts\activate
# Linux/Mac:
source .venv/bin/activate
pip install -r requirements.txt
```

## Configuración SQL Server
1. Abrir SQL Server Management Studio (SSMS)
2. Ejecutar database/schema.sql
3. Ejecutar database/seed.sql
4. Habilitar autenticación mixta en el servidor
5. Crear usuario 'sa' o usar credenciales propias

## Configuración .env
```bash
cp .env.example .env
# Editar .env con tus credenciales de SQL Server
```

## Migraciones y ejecución
```bash
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

## URLs del Backend
- API Base: http://localhost:8000/api/v1/
- Plataformas: http://localhost:8000/api/v1/plataformas/
- Juegos: http://localhost:8000/api/v1/juegos/
- Equipos: http://localhost:8000/api/v1/equipos/
- Docs: http://localhost:8000/docs/
- Admin: http://localhost:8000/admin/

## Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
# Abrir: http://localhost:5173
```

## Base de Datos (SQL Server)
Abrir SSMS y ejecutar en orden:
1. database/schema.sql
2. database/seed.sql

## Estructura del Proyecto

```
esports-project/
|-- backend/
|   |-- esports/
|   |   |-- __init__.py
|   |   |-- settings.py
|   |   |-- urls.py
|   |   |-- wsgi.py
|   |-- api/
|   |   |-- __init__.py
|   |   |-- admin.py
|   |   |-- apps.py
|   |   |-- urls.py
|   |   |-- models/
|   |   |   |-- __init__.py
|   |   |   |-- usuario.py
|   |   |   |-- equipo.py
|   |   |   |-- plataforma.py
|   |   |   |-- juego.py
|   |   |   |-- trofeo.py
|   |   |   |-- consola.py
|   |   |   |-- control.py
|   |   |   |-- sesion.py
|   |   |-- serializers/
|   |   |   |-- __init__.py
|   |   |   |-- usuario_serializer.py
|   |   |   |-- equipo_serializer.py
|   |   |   |-- plataforma_serializer.py
|   |   |   |-- juego_serializer.py
|   |   |   |-- trofeo_serializer.py
|   |   |   |-- consola_serializer.py
|   |   |   |-- control_serializer.py
|   |   |   |-- sesion_serializer.py
|   |   |-- views/
|   |   |   |-- __init__.py
|   |   |   |-- usuario_viewset.py
|   |   |   |-- equipo_viewset.py
|   |   |   |-- plataforma_viewset.py
|   |   |   |-- juego_viewset.py
|   |   |   |-- trofeo_viewset.py
|   |   |   |-- consola_viewset.py
|   |   |   |-- control_viewset.py
|   |   |   |-- sesion_viewset.py
|   |-- manage.py
|   |-- requirements.txt
|   |-- .env.example
|-- frontend/
|   |-- index.html
|   |-- src/
|   |   |-- main.jsx
|   |   |-- App.jsx
|   |   |-- index.css
|   |   |-- api/
|   |   |   |-- axiosConfig.js
|   |   |-- pages/
|   |   |   |-- PlataformasPage.jsx
|   |   |   |-- JuegosPage.jsx
|   |   |   |-- EquiposPage.jsx
|   |   |-- components/
|   |   |   |-- Navbar.jsx
|   |   |   |-- DataTable.jsx
|   |   |   |-- Modal.jsx
|   |   |   |-- Toast.jsx
|   |-- package.json
|   |-- vite.config.js
|   |-- .env.example
|-- database/
|   |-- schema.sql
|   |-- seed.sql
|-- docs/
|   |-- README_diagramas.txt
|-- .gitignore
|-- .env.example
|-- README.md
```

## Features Implementadas

### Backend (Django + DRF)
- **Modelos**: Plataforma, Juego, Equipo, Usuario, Trofeo, Consola, Control, Sesión
- **API REST**: Endpoints completos con ViewSets
- **Base de Datos**: SQL Server 2019+ con mssql-django
- **Serializers**: Con campos extra para relaciones (plataforma_nombre, juego_nombre)
- **Admin Panel**: Todos los modelos registrados
- **Documentación**: API docs con coreapi

### Frontend (React + Vite)
- **Diseño**: Tema cyberpunk con glassmorphism y animaciones
- **Componentes**: Navbar, DataTable, Modal, Toast reutilizables
- **Páginas**: Gestión completa de Plataformas, Juegos y Equipos
- **CRUD**: Crear, leer, actualizar, eliminar con confirmación
- **Búsqueda**: Filtrado en tiempo real
- **Estado Global**: Toast notifications con React Context
- **Responsive**: Mobile-friendly design

### Base de Datos
- **Schema**: DDL completo para SQL Server 2019+
- **Seed Data**: Datos de prueba listos para usar
- **Relaciones**: FKs con ON DELETE SET NULL
- **Índices**: Optimización de rendimiento

## Características Técnicas

### Backend
- **Framework**: Django 4.2 + Django REST Framework 3.14
- **Base de Datos**: SQL Server 2019+ via mssql-django
- **Autenticación**: Django Admin integrado
- **CORS**: Configurado para desarrollo local
- **Validación**: Serializers con validaciones automáticas

### Frontend
- **Framework**: React 18 + Vite
- **Routing**: React Router DOM 6.8
- **HTTP Client**: Axios con interceptors
- **Estilos**: CSS custom con variables y animaciones
- **Tipado**: JavaScript ES6+ (sin TypeScript)

### UI/UX
- **Tema**: Cyberpunk gaming con colores cyan, purple, green
- **Efectos**: Partículas animadas, glassmorphism, glow effects
- **Fuentes**: Orbitron (títulos), Rajdhani (navegación), Inter (contenido)
- **Animaciones**: Transiciones suaves, hover effects, loading spinners
- **Notificaciones**: Toast messages auto-dismissibles

## Desarrollo

### Iniciar Backend
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Editar .env con credenciales SQL Server
python manage.py makemigrations
python manage.py migrate
python manage.py runserver
```

### Iniciar Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

### Configurar Base de Datos
1. Instalar SQL Server 2019+ y SSMS
2. Descargar ODBC Driver 17 for SQL Server
3. Ejecutar `database/schema.sql` en SSMS
4. Ejecutar `database/seed.sql` para datos de prueba
5. Configurar credenciales en `.env`

## Endpoints API

### Plataformas
- `GET /api/v1/plataformas/` - Listar plataformas
- `POST /api/v1/plataformas/` - Crear plataforma
- `GET /api/v1/plataformas/{id}/` - Obtener plataforma
- `PUT /api/v1/plataformas/{id}/` - Actualizar plataforma
- `DELETE /api/v1/plataformas/{id}/` - Eliminar plataforma

### Juegos
- `GET /api/v1/juegos/` - Listar juegos
- `POST /api/v1/juegos/` - Crear juego
- `GET /api/v1/juegos/{id}/` - Obtener juego
- `PUT /api/v1/juegos/{id}/` - Actualizar juego
- `DELETE /api/v1/juegos/{id}/` - Eliminar juego

### Equipos
- `GET /api/v1/equipos/` - Listar equipos
- `POST /api/v1/equipos/` - Crear equipo
- `GET /api/v1/equipos/{id}/` - Obtener equipo
- `PUT /api/v1/equipos/{id}/` - Actualizar equipo
- `DELETE /api/v1/equipos/{id}/` - Eliminar equipo



## Licencia
MIT License - Libre para uso educativo y comercial
