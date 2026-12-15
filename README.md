# Teslo Shop

Aplicación web de e-commerce construida con React + TypeScript + Vite. Incluye catálogo público de productos, autenticación de usuarios y panel de administración para gestionar productos.

## Características

- **Tienda pública**
  - Página de inicio con listado de productos.
  - Filtrado por género (`/gender/:gender`).
  - Vista de detalle de producto (`/product/:idProduct`).
  - Paginación de productos.
- **Autenticación**
  - Inicio de sesión y registro.
  - Verificación de sesión al iniciar la app.
  - Rutas protegidas para usuarios no autenticados y para administradores.
  - Manejo de estado de autenticación con Zustand.
- **Panel de administración** (`/admin`)
  - Dashboard con métricas y componentes visuales.
  - Listado de productos.
  - Creación y edición de productos.
- **Integración con API**
  - Consumo de backend mediante Axios.
  - Configuración de URL base por variables de entorno.
- **Manejo de datos asíncronos**
  - TanStack React Query para fetching, caché y estado de servidor.
  - React Query Devtools en desarrollo.

## Tecnologías utilizadas

- **React 19** + **TypeScript**
- **Vite** (bundler y entorno de desarrollo)
- **React Router 7** (enrutamiento)
- **TanStack React Query** (gestión de datos remotos)
- **Zustand** (estado global de autenticación)
- **Axios** (cliente HTTP)
- **Tailwind CSS 4** (estilos)
- **shadcn/ui** + **Radix/Base UI** (componentes UI)
- **Lucide React** (iconos)
- **React Hook Form** (formularios)
- **Sonner** (notificaciones)
- **date-fns** / **react-day-picker** (fechas)
- **ESLint** (linting)

## Requisitos previos

- [Node.js](https://nodejs.org/) (recomendado: versión LTS reciente)
- npm (incluido con Node.js)
- Backend de Teslo Shop en ejecución (API REST)

## Instalación y ejecución

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd teslo-shop
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**

   Crea un archivo `.env` en la raíz del proyecto tomando como base `.env.template`:

   ```bash
   # Windows (PowerShell)
   Copy-Item .env.template .env
   ```

   Define la URL del backend:

   ```env
   VITE_API_URL=http://localhost:3000/api
   ```

4. **Verificar que el backend esté corriendo**

   La aplicación consume la API definida en `VITE_API_URL`. Asegúrate de que el backend esté disponible antes de iniciar el frontend.

5. **Iniciar en modo desarrollo**
   ```bash
   npm run dev
   ```

   Vite mostrará la URL local (por defecto `http://localhost:5173`).

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo con Vite |
| `npm run build` | Compila TypeScript y genera el build de producción |
| `npm run preview` | Previsualiza el build de producción localmente |
| `npm run lint` | Ejecuta ESLint sobre el proyecto |

## Variables de entorno

| Variable | Descripción | Ejemplo |
|---|---|---|
| `VITE_API_URL` | URL base de la API del backend | `http://localhost:3000/api` |

> Las variables de Vite deben comenzar con `VITE_` para estar disponibles en el cliente.

## Estructura del proyecto

```text
src/
├── admin/          # Módulo de administración (pages, components, hooks, actions)
├── api/            # Cliente Axios y acciones de API
├── assets/         # Recursos estáticos
├── auth/           # Autenticación (actions, store, layouts, pages)
├── components/     # Componentes compartidos y UI
├── interfaces/     # Tipos/Interfaces compartidas
├── lib/            # Utilidades
├── router/         # Configuración de rutas
├── shop/           # Módulo de tienda (pages, components, hooks)
├── main.tsx        # Punto de entrada
└── TesloShopApp.tsx # Composición principal de la app
```

## Rutas principales

- `/` — Inicio (catálogo)
- `/product/:idProduct` — Detalle de producto
- `/gender/:gender` — Productos por género
- `/auth/login` — Inicio de sesión
- `/auth/register` — Registro
- `/admin` — Dashboard (requiere rol admin)
- `/admin/products` — Gestión de productos (requiere rol admin)
- `/admin/products/:id` — Crear/editar producto (requiere rol admin)

## Notas

- El proyecto usa alias `@/` apuntando a `src/` (configurado en `vite.config.ts`).
- Al iniciar, la app verifica el estado de autenticación antes de renderizar las rutas.
- Si no cuentas con el backend, la app no podrá cargar datos ni autenticar usuarios correctamente.
