import { Router } from 'express';
import { getWeather } from '../controllers/weatherController.js';

const router = Router();

// /api/weather/current?q=CityName
router.get('/current', getWeather);

export default router;
