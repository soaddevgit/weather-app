# 🌤️ Weather App (Proyecto de Práctica)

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

---

## 📝 Notas para mi yo del futuro (o para ti si andas chismeando el repo)
*   **Historial de Búsquedas:** Se guardan en el `localStorage` del navegador para no meter bases de datos SQL innecesarias en un proyecto de prueba.
*   **Despliegue (Hosting)**: Si alguna vez quiero subir esto, lo más barato/fácil sería separar los componentes:
    1.  Subir la carpeta `/frontend` a **Vercel** o **Netlify**.
    2.  Subir `/backend` a **Render** o **Railway**.
    3.  Usar **Upstash** (gratis) para obtener una URL de Redis y pasársela al backend.
    *(Si me siento geek, puedo rentar un VPS de $5 en DigitalOcean y correr el `docker compose` ahí adentro y listo).*

¡Eso es todo! Siéntete libre de navegar el código y ver cómo funcionan las animaciones CSS. 🎈
