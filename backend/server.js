import express from 'express';
import cors from 'cors';
import { redisCache } from './src/services/redisService.js';
import weatherRoutes from './src/routes/weatherRoutes.js';

const app = express();
const PORT = process.env.PORT || 4000;

// Configurar CORS restrictivo para el Frontend
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  methods: ['GET', 'POST']
}));
app.use(express.json());

// Routes
app.use('/api/weather', weatherRoutes);

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Weather Backend funcionando',
    provider: process.env.USE_MOCK === 'false' ? 'REAL' : 'MOCK',
    redisConnected: redisCache.client.isOpen
  });
});

// Middleware para atrapar rutas no existentes (404)
app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Ruta no encontrada', data: null });
});

app.listen(PORT, async () => {
  console.log(`🚀 Servidor backend corriendo en el puerto ${PORT}`);
  await redisCache.connect();
});
