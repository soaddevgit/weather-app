# 🌤️ Weather App (Proyecto de Práctica)

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

¡Hola! 👋 Este es un proyecto de práctica (pero muy bien armado) donde construí una aplicación del clima enfocada en probar cosas chulas de Front-end y una arquitectura back-end limpia y dockerizada.

![Weather App Snapshot](./frontend/public/cover.png) *(Imagina un screenshot súper genial aquí)*

## 🎮 ¿De qué trata?

El objetivo principal de este proyecto era salir de la "típica app del clima básica" y meterle ingeniería real por detrás, sin depender de librerías CSS externas mágicas (todo es Vanilla CSS a pulso).

### Lo que hace que este proyecto sea especial:
*   **Contenedores al Rescate (Docker)**: No necesitas ensuciar tu compu instalando Node. Todo el proyecto (Front, Back y Base de Datos) corre en contenedores aislados.
*   **Animaciones CSS "Handmade"**: Desde lluvia con relámpagos asíncronos hasta un sol pulsante con rayos y un fondo estilo *Glassmorphism* animado (¡Puros keyframes sin librerías pesadas!).
*   **Geolocalización Automática**: Entras y te detecta para darte el clima local (y tiene fallback si rechazas el permiso).
*   **Caché en Redis**: El backend no va a Internet por cada petición. Guarda las respuestas en Redis (Cache-Aside Pattern). Esto es vital si mañana la API de clima que use me cobra por cada petición.
*   **Desarrollo en Capas**: Uso *Strategy Pattern* en el backend de Node/Express. Ahorita usa un servicio de datos *Mockeado* (falsos), pero con un cambio en las variables de entorno se conectará a una API real (OpenWeather, etc.).

## 🏗️ Cómo está construido (El Stack)

*   **Front-end**: React 18 (construido súper rápido con Vite) + CSS puro.
*   **Back-end**: Node.js + Express (BFF - Backend for Frontend). Valida cositas con `zod`.
*   **Base de Datos / Caché**: Redis 7.2.

## 🧠 Arquitectura y Detalles Técnicos (Para los curiosos del código)

Para asegurar que esta aplicación cuente con una base sólida y escalable, implementé varias decisiones de arquitectura de nivel intermedio/avanzado:

### 1. Backend: API Segura con Patrones de Diseño
*   **Validación Estricta:** Las consultas (query strings) recibidas en `/api/weather/current?q=...` no se inyectan directamente. Primero pasan por una validación de Esquema usando la librería **Zod**, filtrando longitud y strings malformados, lo cual es vital para prevenir inyecciones.
*   **Strategy & Adapter Patterns:** El servicio del clima está desacoplado del controlador usando una "fábrica" (`weatherProviderFactory.js`). El controlador no sabe si está consultando datos Mockeados o una API real externa; esta lógica le pertenece al proveedor inyectado. Adicionalmente, implementé el patrón Adapter para mapear cualquier respuesta desordenada de un proveedor de clima hacia un JSON limpio y predecible para mi Frontend.
*   **Patrón Cache-Aside:** Antes de consultar datos, el backend lee el estado de Redis. Si ocurre un *Cache Miss*, procesa el Adapter y escribe los resultados en la memoria de Redis con un Time-to-Live (TTL) de 10 minutos (600 segundos). Esto minimiza latencias y abarata costos de servidor.

### 2. Frontend: Reactividad y CSS Variables
*   **Custom Hooks para el Estado:** La lógica compleja y asíncrona de obtención de datos, manejo de errores (*try/catch*) y guardado en `LocalStorage` fue delegada al hook personalizado `useWeather.js`. De esta manera, mi componente de vista (`App.jsx`) se mantiene limpio (solo se preocupa de inyectar variables JSX a la pantalla).
*   **Manipulación Dinámica del DOM Estilizado:** Al recibir una respuesta de clima, React inyecta pragmáticamente modificadores de estilo en la etiqueta global `<body>` (ej. `.theme-rainy`). Esto actúa como un gatillo que altera múltiples **variables HSL CSS globales**.
*   **Animaciones Avanzadas y Performantes:** Implementé keyframes complejos que incluyen: mallas de degradado en movimiento perpetuo (ampliando el `background-size`), filtros de desenfoque masivos (`blur(80px)`) rotativos para dar efecto de esferas 3D inyectadas en pseudo-clases, rotación matemática de pseudo-bordes en los iconos y desfase asincrónico (animation-delay) para crear cortinas realistas de lluvia. Todo procesado mediante aceleración de hardware en el motor de estilos del navegador, reduciendo el JS a cero.

## � Cómo correrlo en tu compu

¡Es facilísimo si tienes Docker Compose v2!

1. Clona esto.
2. Abre la terminal en la carpeta principal.
3. Corre el comando maestro:
    ```bash
    docker compose up -d --build
    ```
4. Abre `http://localhost:3000` en tu navegador.
5. (Para apagarlo solo corre `docker compose down`).

¡Eso es todo! Siéntete libre de navegar el código y ver cómo funcionan las animaciones CSS. 🎈

## 📄 Licencia

Este proyecto está bajo la Licencia **MIT** - mira el archivo [LICENSE](LICENSE) para más detalles. (En resumen: eres libre de usar, modificar y comercializar este código).
