# 🌤️ Weather App (Premium)

Una aplicación web del clima moderna y de estética *Premium* orientada a microservicios.

## 🚀 Arquitectura
El proyecto está 100% dockerizado y compuesto por **tres microservicios** (sin instalaciones locales en tu host):

1. **Frontend (`/frontend`)**: Interfaz creada en React (Vite). Utiliza **Vanilla CSS** con variables HSL para generar Glassmorphism y recolorización basada en el estado del tiempo (Sol, Lluvia, etc). Corre en `localhost:3000`.
2. **Backend (`/backend`)**: API REST en Node.js (Express). Construida bajo el patrón *Strategy* y *Adapter* (actualmente usando un proveedor de Mock Data escalable). Corre en `localhost:4000`.
3. **Caché (`redis`)**: Contenedor de Redis en `localhost:6379`. Implementa un patrón *Cache-Aside* en los endpoints del Backend para memorizar consultas y evitar sobrecarga hacia el API del clima principal.

## 📦 Cómo Levantar el Proyecto

Asumiendo que tienes instalado Docker y Docker Compose v2:

```bash
# Para compilar e iniciar los 3 contenedores:
docker compose up -d --build

# Para bajarlos:
docker compose down
```

## 🛠️ Tecnologías Principales
- **React 18 + Vite** (Sin Tailwind, full Vanilla CSS Dinámico).
- **Node.js 20 + Express** (BFF - Backend for Frontend).
- **Redis 7.2** (Gestión de estado y caché).
- **Zod** (Validaciones de esquema de datos y variables de entorno).

## ✨ Características Especiales
- **Geolocalización Automática**: La API nativa del navegador interroga la ubicación para conseguir tu clima nada más entrar.
- **Micro-interacciones Condicionales**: El CSS global viaja de dorados (Soleado) a grises profundos (Lluvia) inyectando selectores de Body manipulados por React.
- **Persistencia Ligera**: El historial de las últimas 5 búsquedas se aloja en el `LocalStorage` eficientemente, sin forzar creación de cuentas en Bases de Datos. 

## 📝 Documentación Interna para IA
Si eres un agente IA analizando la base o buscando cómo extender el código, revisa siempre la carpeta `/docs`, específicamente:
- `docs/CONTEXT.md`
- `docs/TECH_STACK.md`
