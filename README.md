# Fast Tester API

Una API REST para gestionar usuarios construida con **Express.js** y **MySQL2**.

## 🚀 Características

- API RESTful para operaciones CRUD de usuarios
- Validación de datos
- Conexión a base de datos MySQL
- TypeScript para mayor seguridad de tipos
- ESLint y Prettier para calidad de código

## 📋 Requisitos Previos

- Node.js (v18+)
- npm
- MySQL 8.0+

## 🔧 Instalación

```bash
# Clonar el repositorio
git clone <repository-url>
cd fast-tester

# Instalar dependencias
npm install

# Compilar TypeScript
npm run build
```

## ▶️ Ejecución

```bash
# Modo desarrollo (con hot reload)
npm run dev

# Modo producción
npm run start

# Linting
npm run lint

# Formatear código
npm run format
```

El servidor se ejecutará en `http://localhost:3010` (o el puerto especificado en `PORT`).

## 📡 Endpoints

### 1. Home
```
GET /
```
Verifica que la API está funcionando correctamente.

**Respuesta (200):**
```json
{
  "message": "API working ok"
}
```

---

### 2. Crear Usuario
```
POST /users
```
Crea un nuevo usuario en la base de datos.

**Body (JSON):**
```json
{
  "nombre": "Juan Pérez",
  "email": "juan@example.com"
}
```

**Respuesta (201):**
```json
{
  "id": 1,
  "nombre": "Juan Pérez",
  "email": "juan@example.com"
}
```

**Errores:**
- `500`: Error al insertar en la base de datos

---

### 3. Obtener Usuarios
```
GET /users
```
Obtiene todos los usuarios o filtra por parámetros de búsqueda.

**Parámetros de Query (opcional):**
- `id` - Buscar por ID específico
- `nombre` - Buscar por nombre exacto

**Ejemplos:**
- `GET /users` - Obtiene todos los usuarios
- `GET /users?id=1` - Obtiene el usuario con ID 1
- `GET /users?nombre=Juan` - Obtiene usuarios con nombre "Juan"

**Respuesta (200):**
```json
[
  {
    "id": 1,
    "nombre": "Juan Pérez",
    "email": "juan@example.com"
  }
]
```

**Errores:**
- `500`: Error al consultar la base de datos

---

### 4. Actualizar Usuario
```
PUT /users/:id
```
Actualiza el nombre y/o email de un usuario existente.

**Parámetros:**
- `:id` - ID del usuario a actualizar

**Body (JSON) - Al menos uno requerido:**
```json
{
  "nombre": "Juan Pablo Pérez",
  "email": "juanpablo@example.com"
}
```

**Respuesta (200):**
```json
{
  "message": "Usuario actualizado exitosamente"
}
```

**Errores:**
- `400`: No se proporcionó nombre ni email
- `404`: Usuario no encontrado
- `500`: Error al actualizar la base de datos

---

### 5. Eliminar Usuario
```
DELETE /users/:id
```
Elimina un usuario de la base de datos.

**Parámetros:**
- `:id` - ID del usuario a eliminar

**Respuesta (200):**
```json
{
  "message": "Usuario eliminado exitosamente"
}
```

**Errores:**
- `404`: Usuario no encontrado
- `500`: Error al eliminar de la base de datos

---

## 🗄️ Base de Datos

La API requiere una tabla `usuarios` con la siguiente estructura:

```sql
CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 📁 Estructura del Proyecto

```
src/
├── index.ts          # Configuración de la aplicación Express y rutas
├── useController.ts  # Controladores de los endpoints
└── db.ts             # Configuración de conexión a MySQL
```

## 🔐 Variables de Entorno

```env
PORT=3010
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password
DB_NAME=database_name
```

## 📝 Scripts Disponibles

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Inicia el servidor en modo desarrollo con recarga automática |
| `npm run build` | Compila TypeScript a JavaScript |
| `npm start` | Ejecuta la aplicación compilada |
| `npm run lint` | Verifica el código con ESLint |
| `npm run format` | Formatea el código con Prettier |
| `npm test` | Ejecuta las pruebas (no configuradas aún) |

## 💡 Ejemplo de Uso

```bash
# Obtener todos los usuarios
curl http://localhost:3010/users

# Crear un nuevo usuario
curl -X POST http://localhost:3010/users \
  -H "Content-Type: application/json" \
  -d '{"nombre":"María García","email":"maria@example.com"}'

# Actualizar un usuario
curl -X PUT http://localhost:3010/users/1 \
  -H "Content-Type: application/json" \
  -d '{"nombre":"María García López"}'

# Eliminar un usuario
curl -X DELETE http://localhost:3010/users/1
```

## 📄 Licencia

ISC

## 👨‍💻 Autor

Proyecto Fast Tester: material para el curso dictado por Sergio Ortega sobre backend con node.js y TS
