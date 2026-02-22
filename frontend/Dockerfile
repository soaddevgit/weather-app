# Stage 1: Build y dependencias
FROM node:20-alpine
WORKDIR /app

# Copiar archivos de dependencias
# (Nota: copy package*.json, pero la primera vez que se monta el volumen 
# si no hay node_modules local, se debe instalar. Haremos install en el startup dev)
COPY package*.json ./
RUN npm install

# Copiar resto del código
COPY . .

# Exponer el puerto
EXPOSE 3000

# En modo dev con Vite, necesitamos exponer el host para que sea accesible fuera del contenedor Docker
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
