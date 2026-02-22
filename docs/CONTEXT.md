# Contexto del Negocio y Proyecto (Weather App)

## Meta
Desarrollar una aplicación del clima "Premium" y de gran calidad visual, orientada a microservicios en contenedores (Frontend, Backend, Redis).

## Flujo de Datos
1. El usuario entra al Frontend (React+Vite) y se intenta solicitar su geolocalización. Si la rechaza, se solicita ciudad manual.
2. El Frontend hace una petición HTTP GET al Backend (Node.js).
3. El Backend revisa si los datos del clima de esa ubicación están en Redis (Caché).
4. Si están en caché, los devuelve (Ahorrando tiempo y cuota externa).
5. Si no están en caché, el Backend consulta el `WeatherProvider` configurado (actualmente: `MockWeatherService`).
6. El Adapter en el Backend parsea la respuesta "fea" de la API externa (o mock) y entrega un objeto unificado y limpio al frontend.
7. El Frontend recibe los datos y:
   - Guarda la búsqueda en `LocalStorage` como historial reciente.
   - Cambia las variables HSL de Vanilla CSS para modificar el estilo y ambiente visual de la aplicación según la condición climática (Sol, Lluvia, Nieve).

## Microservicios y Puertos (Dev)
- **Frontend**: Localhost `3000` (Directorio `/frontend`)
- **Backend**: Localhost `4000` (Directorio `/backend`)
- **Redis Cache**: Localhost `6379` (Docker Image)

## Diseño Visual
El Frontend NO utiliza Tailwind por defecto. Implementa **Vanilla CSS** mediante el uso de tokens (variables) HSL y animaciones micro-interactivas orientadas al lujo (`Premium`).

## Notas para IA
- Respetar siempre la arquitectura de 3 contenedores.
- No conectar a base de datos persistente (SQL) por ahora, la persistencia inicial es en `LocalStorage` y `Redis` (volátil).
- Evitar instalar dependencias superfluas.
