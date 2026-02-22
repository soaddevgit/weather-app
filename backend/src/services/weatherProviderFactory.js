import { MockWeatherService } from './mockWeatherService.js';
// Aquí en el futuro importaríamos RealWeatherService

class WeatherProviderFactory {
    static getProvider() {
        const useMock = process.env.USE_MOCK !== 'false'; // Por defecto true

        if (useMock) {
            console.log('☁️ Usando MockWeatherService');
            return new MockWeatherService();
        }

        // return new RealWeatherService();
        throw new Error("RealWeatherService not implemented yet");
    }
}

export const weatherService = WeatherProviderFactory.getProvider();
