import { createClient } from 'redis';

const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';

class RedisCache {
    constructor() {
        this.client = createClient({ url: redisUrl });

        this.client.on('error', (err) => console.error('Redis Client Error', err));
        this.client.on('connect', () => console.log('✅ Conectado a Redis'));
    }

    async connect() {
        if (!this.client.isOpen) {
            await this.client.connect();
        }
    }

    async get(key) {
        try {
            const data = await this.client.get(key);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error(`Error obteniendo clave ${key} de Redis:`, error);
            return null;
        }
    }

    async set(key, value, expirationSeconds = 600) {
        try {
            await this.client.setEx(key, expirationSeconds, JSON.stringify(value));
        } catch (error) {
            console.error(`Error guardando clave ${key} en Redis:`, error);
        }
    }
}

export const redisCache = new RedisCache();
