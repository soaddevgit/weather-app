# Stage 1: Build y dependencias
FROM node:20-alpine
WORKDIR /app

# Copiar configuración de dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm install

# Copiar el resto del código
COPY . .

# Exponer el puerto
EXPOSE 4000

# Usar el modo dev por defecto (con --watch de Node 20)
CMD ["npm", "run", "dev"]
