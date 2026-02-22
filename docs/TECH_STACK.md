# Pila Tecnológica (Tech Stack)

## Consideraciones de Entorno
- La aplicación corre entera en **Docker** (`docker compose`).
- Variables de entorno obligadas e inyectadas desde Docker Compose o ficheros `.env`.

## Frontend
- **React 18** compilado con **Vite**.
- Componentes Funcionales y Hooks (`useState`, `useEffect`).
- **Vanilla CSS**: Sistema basado en variables CSS `--color-primary`, `--bg-weather`, etc. 
- Almacenamiento local mediante `LocalStorage API`.
- Acceso a Hardware: `Geolocation API` nativa del explorador con Fallback graceful.

## Backend (BFF - Backend For Frontend)
- **Node.js (v20)** y **Express.js**.
- Aplicación de diseño orientado a objetos y capas: `Controller` -> `Service` -> `Provider/Repository`.
- **CORS Estricto**: Rechaza llamadas que no vengan del puerto/dominio del Frontend.
- **Validaciones**: Se usará `zod` para validar el `.env` y los payloads de las peticiones REST.

## Capa de Datos
- **Redis (v7.2)** (`redis-server`). Usado para caché rápida (Cache-Aside pattern).

## Convenciones de Código
1. **Comillas**: Simples en JS/TS, dobles en JSON y HTML.
2. **Nombrado CSS**: Variante de BEM (Block Element Modifier) simple para componentes: `.WeatherCard`, `.WeatherCard__title`, `.WeatherCard--rainy`.
3. **Módulos JS**: Se usarán ESModules (`import/export`) en todo el proyecto, incluso en backend (marcando `"type": "module"` en `package.json`).
4. **Respuestas API Standard**: Todas las respuestas del backend deberán lucir como:
   ```json
   {
      "success": true,
      "data": { ... },
      "error": null
   }
   ```
