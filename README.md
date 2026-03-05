# 🌤️ WeatherNow App

![Weather App Cover Image](./frontend/public/cover.png) *(Puedes poner un pantallazo de tu app aquí después)*

WeatherNow es una aplicación web del clima moderna y de estética *Premium*. Está diseñada desde cero para demostrar habilidades avanzadas de Front-end y arquitectura de Back-end utilizando contenedores docker, microservicios y puro ingenio en CSS (Cero librerías de estilos extras).

## ✨ Características Especiales

*   **Geolocalización Automática**: Integración nativa que detecta tu clima al instante.
*   **Mesh Gradient Animado & Glassmorphism**: El fondo está vivo. Es un gradiente de malla gigante que fluye constantemente de forma infinita, adornado con esferas ambientales (*blobs*) desenfocadas que orbitan en tu pantalla. Todo esto combinado con elementos de interfaz translúcidos y una suave textura de ruido (*noise overlay*).
*   **Animaciones CSS de Físicas Dinámicas**: Dependiendo del clima, la tarjeta principal y la sección de pronóstico (Forecast) emiten animaciones construidas puramente con Keyframes. Desde soles pulsantes con rayos que rotan, hasta nubes que emiten relámpagos asincrónicos mientras dejan caer gotas a diferentes velocidades.
*   **Caché Avanzado**: El microservicio backend implementa **Redis** en un patrón *Cache-Aside* para almacenar las respuestas, lo que garantiza tiempos de respuesta de milisegundos y protege la cuota de peticiones hacia APIs de clima reales.
*   **Persistencia Fluida**: Historial de búsquedas recientes persistentes almacenado eficientemente en `LocalStorage`.

## 🚀 Arquitectura (100% Dockerizada)

El proyecto está dividido en tres microservicios, lo que significa que el host no requiere la instalación de Node.js o bases de datos; todo corre con Docker.

1.  **Frontend (`/frontend`)**: **React 18 + Vite**. (Puerto 3000)
    *   Arquitectura basada en Custom Hooks (`useWeather.js`).
    *   Componentes aislados (`<WeatherCard />`, `<ForecastRow />`, `<AmbientBackground />`).
2.  **Backend (`/backend`)**: **Node.js 20 + Express**. (Puerto 4000)
    *   API REST que funciona como "Backend For Frontend" (BFF).
    *   Implementa el *Strategy Pattern* (Para intercambiar fácilmente entre datos Mock y APIs Reales de clima).
    *   Implementa validaciones fuertes con **Zod** y **CORS** estricto.
3.  **Caché (`redis`)**: **Redis 7.2**. (Puerto 6379)

## 📦 Desarrollo Local

Clona este repositorio, y con Docker Compose instalado (v2), simplemente corre:

```bash
docker compose up -d --build
```
Una vez que las imágenes se construyan, accede a `http://localhost:3000`.

## 🌐 Opciones Sugeridas de Hosting (Despliegue Producción)

Dado que este proyecto es una arquitectura multi-contenedor (Frontend + API Node + Redis), existen dos formas principales de publicarlo en internet.

### Opción 1: Desacoplado (Recomendado para Portafolio)
*Bajo costo, fácil de mantener.*
1.  **Frontend (React/Vite)**
    *   **Vercel o Netlify**: Extremadamente sencillo y **gratis**. Entras, enlazas tu cuenta de GitHub, apuntas a la carpeta `/frontend` y se sube automáticamente a una URL (ej. `tu-weather-app.vercel.app`).
2.  **Backend (Node.js)**
    *   **Render.com o Railway**: Ofrecen planes gratuitos para APIs de Node. Puedes enlazar la carpeta `/backend`. (Nota: los planes gratuitos se "duermen" si no se usan, despertando en 50 segundos en la primera visita).
3.  **Redis (Base de Datos en Memoria)**
    *   **Upstash**: Plataforma *Serverless* de Redis. En su plan gratuito no necesitas tarjeta de crédito. Te darán un link de tipo `redis://...`. Ese link lo pondrás en las variables de entorno (`REDIS_URL`) dentro de Render o Railway.

### Opción 2: 100% Dockerizado (VPS)
*Para mantener la arquitectura exacta como está en tu máquina.*
*   **DigitalOcean Droplet o Hetzner VPS**: Cuesta ~$5 a $6 dólares al mes. Te dan una computadora en blanco en la nube (Linux). Entras, instalas Docker, clonas tu repositorio y corres `docker compose up -d`. Compras un dominio y lo apuntas a la IP de ese servidor.

---

*Hecho con ♥️ y puro Vanilla CSS por [Tu Nombre / Usuario]*
