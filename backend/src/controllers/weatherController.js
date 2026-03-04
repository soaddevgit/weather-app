import { z } from 'zod';
import { weatherService } from '../services/weatherProviderFactory.js';
import { redisCache } from '../services/redisService.js';

const querySchema = z.object({
    q: z.string().min(2, "La ciudad debe tener al menos 2 caracteres").max(50, "La ciudad es demasiado larga")
});

export const getWeather = async (req, res, next) => {
    try {
        // 1. Validar input con Zod
        const validation = querySchema.safeParse(req.query);
        if (!validation.success) {
            return res.status(400).json({
                success: false,
                error: validation.error.errors[0].message,
                data: null
            });
        }

        const city = validation.data.q.toLowerCase().trim();
        const cacheKey = `weather:${city}`;

        // 2. Revisar si está en la caché (Redis)
        const cachedData = await redisCache.get(cacheKey);
        if (cachedData) {
            console.log(`⚡ Devolviendo desde caché: ${city}`);
            return res.json({
                success: true,
                data: cachedData,
                source: 'cache',
                error: null
            });
        }

        // 3. Sino, pedir los datos al proveedor (Mock hoy, Real mañana)
        console.log(`🌐 Pidiendo a proveedor externo: ${city}`);
        const weatherData = await weatherService.getCurrentWeather(city);

        // 4. Transformar los datos (Adapter pattern). En este caso el mock ya los da limpios,
        // pero aquí adaptaríamos la respuesta de APIs sucias como OpenWeather.
        const cleanData = {
            location: weatherData.location.name,
            country: weatherData.location.country,
            temperatureText: `${weatherData.current.temp_c}°C`,
            temperatureNumber: weatherData.current.temp_c,
            condition: weatherData.current.condition.text,
            humidity: weatherData.current.humidity,
            wind: weatherData.current.wind_kph,
            forecast: weatherData.forecast.map(day => ({
                date: day.date,
                temperatureText: `${day.temp_c}°C`,
                condition: day.condition.text
            }))
        };

        // 5. Guardar en caché (Time-to-Live 10 minutos = 600 segundos)
        await redisCache.set(cacheKey, cleanData, 600);

        // 6. Devolver respuesta estandarizada
        res.json({
            success: true,
            data: cleanData,
            source: 'api',
            error: null
        });
    } catch (error) {
        console.error('Error in getWeather controller:', error);
        res.status(500).json({
            success: false,
            error: 'Error interno obteniendo el clima',
            data: null
        });
    }
};
