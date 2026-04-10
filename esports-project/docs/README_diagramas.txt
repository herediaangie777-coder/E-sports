# eSports Training Center - Diagramas y Documentación

## Diagrama Entidad-Relación

```
PLATAFORMAS
- id (PK)
- nombre
- descripcion
- fabricante
- anio_lanzamiento

JUEGOS
- id (PK)
- nombre
- genero
- descripcion
- plataforma_id (FK -> PLATAFORMAS.id)
- existencias

EQUIPOS
- id (PK)
- nombre
- nivel
- juego_id (FK -> JUEGOS.id)
- puntos_totales
- fecha_creacion

USUARIOS
- id (PK)
- nombre
- email (UNIQUE)
- rol
- equipo_id (FK -> EQUIPOS.id)
- puntos_totales
- fecha_registro

TROFEOS
- id (PK)
- nombre
- descripcion
- puntos
- usuario_id (FK -> USUARIOS.id)
- fecha_otorgado

CONSOLAS
- id (PK)
- nombre
- plataforma_id (FK -> PLATAFORMAS.id)
- total_disponibles
- en_uso

CONTROLES
- id (PK)
- codigo (UNIQUE)
- consola_id (FK -> CONSOLAS.id)
- disponible

SESIONES
- id (PK)
- equipo_id (FK -> EQUIPOS.id)
- consola_id (FK -> CONSOLAS.id)
- estado
- hora_inicio
- hora_fin
- motivo_cancelacion
- puntos_experiencia
```

## Flujo de Trabajo del Sistema

### 1. Gestión de Plataformas
- Crear plataformas (PlayStation, Xbox, PC Gaming)
- Asignar fabricantes y años de lanzamiento
- Las plataformas son la base para juegos y consolas

### 2. Gestión de Juegos
- Crear juegos asociados a plataformas
- Controlar existencias de copias
- Los juegos se asignan a equipos para entrenamiento

### 3. Gestión de Equipos
- Formar equipos con diferentes niveles (principiante a pro)
- Asignar juegos especializados a cada equipo
- Los equipos acumulan puntos a través de miembros y sesiones

### 4. Gestión de Usuarios
- Registrar atletas, árbitros, administrativos
- Asignar usuarios a equipos
- Los usuarios acumulan puntos y trofeos

### 5. Sistema de Trofeos
- Otorgar trofeos por logros
- Los trofeos suman puntos a usuarios
- Sistema de reconocimiento y motivación

### 6. Gestión de Recursos Físicos
- Control de consolas disponibles
- Gestión de controles por consola
- Seguimiento de estado de uso

### 7. Sistema de Sesiones
- Programar sesiones de entrenamiento
- Asignar equipos a consolas específicas
- Controlar estados: programada, en curso, cerrada, cancelada
- Otorgar puntos de experiencia por sesiones completadas

## Arquitectura del Sistema

### Backend (Django + DRF)
```
Client (React) --> API Gateway (Django REST Framework) --> Business Logic (Models) --> Database (SQL Server)
```

### Frontend (React + Vite)
```
User Interface --> React Components --> State Management --> API Client (Axios) --> Backend API
```

### Base de Datos (SQL Server)
```
Tables --> Relationships --> Indexes --> Constraints --> Stored Procedures (futuro)
```

## Endpoints API Disponibles

### Plataformas
- GET /api/v1/plataformas/ - Listar todas las plataformas
- POST /api/v1/plataformas/ - Crear nueva plataforma
- GET /api/v1/plataformas/{id}/ - Obtener plataforma específica
- PUT /api/v1/plataformas/{id}/ - Actualizar plataforma
- DELETE /api/v1/plataformas/{id}/ - Eliminar plataforma

### Juegos
- GET /api/v1/juegos/ - Listar todos los juegos
- POST /api/v1/juegos/ - Crear nuevo juego
- GET /api/v1/juegos/{id}/ - Obtener juego específico
- PUT /api/v1/juegos/{id}/ - Actualizar juego
- DELETE /api/v1/juegos/{id}/ - Eliminar juego

### Equipos
- GET /api/v1/equipos/ - Listar todos los equipos
- POST /api/v1/equipos/ - Crear nuevo equipo
- GET /api/v1/equipos/{id}/ - Obtener equipo específico
- PUT /api/v1/equipos/{id}/ - Actualizar equipo
- DELETE /api/v1/equipos/{id}/ - Eliminar equipo

## Flujo de Datos

### Creación de Equipo
1. Frontend: Formulario de equipo
2. API: POST /api/v1/equipos/
3. Backend: Validación y creación en BD
4. Frontend: Actualización de lista con toast de éxito

### Asignación de Juego a Equipo
1. Frontend: Select de juegos en formulario equipo
2. API: PUT /api/v1/equipos/{id}/ con juego_id
3. Backend: Actualizar FK en BD
4. Frontend: Refrescar datos

### Búsqueda y Filtrado
1. Frontend: Input de búsqueda
2. Estado: searchTerm en React state
3. Render: Filtrado local de datos
4. UI: Actualización dinámica de tabla

## Estado Global del Frontend

### Context Providers
- ToastProvider: Gestión de notificaciones
- Futuro: AuthProvider, ThemeProvider

### Component State
- DataTable: loading state
- Modal: isOpen, formData, saving
- Pages: data, loading, searchTerm

## Seguridad y Validación

### Backend
- Django CSRF protection
- DRF serializers validation
- SQL parameterized queries (Django ORM)

### Frontend
- Input validation en formularios
- Confirmación para eliminaciones
- Sanitización de datos de usuario

## Performance Optimizations

### Base de Datos
- Índices en FKs y campos de búsqueda
- Queries optimizadas con select_related
- Connection pooling (futuro)

### Frontend
- Component memoization (React.memo)
- Debounced search (futuro)
- Lazy loading de componentes

## Escalabilidad Futura

### Backend
- Microservices para diferentes dominios
- Redis para caching
- Background jobs con Celery

### Frontend
- State management con Redux/Zustand
- Virtual scrolling para tablas grandes
- PWA capabilities

### Base de Datos
- Read replicas para consultas pesadas
- Partitioning por tiempo
- NoSQL para logs y analytics
