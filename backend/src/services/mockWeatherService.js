export class MockWeatherService {
    constructor() {
        this.name = 'Mock Service';

        // Base de datos en memoria para simular resultados rápidos
        this.mockDatabase = {
            'madrid': {
                location: { name: 'Madrid', country: 'Spain', lat: 40.4168, lon: -3.7038 },
                current: { temp_c: 22, condition: { text: 'Sunny', code: 1000 }, humidity: 40, wind_kph: 15 },
                forecast: [
                    { date: 'Hoy', temp_c: 22, condition: { text: 'Sunny' } },
                    { date: 'Mañana', temp_c: 24, condition: { text: 'Sunny' } },
                    { date: 'Pasado', temp_c: 20, condition: { text: 'Cloudy' } }
                ]
            },
            'londres': {
                location: { name: 'Londres', country: 'UK', lat: 51.5074, lon: -0.1278 },
                current: { temp_c: 12, condition: { text: 'Rain', code: 1189 }, humidity: 82, wind_kph: 20 },
                forecast: [
                    { date: 'Hoy', temp_c: 12, condition: { text: 'Rain' } },
                    { date: 'Mañana', temp_c: 14, condition: { text: 'Cloudy' } },
                    { date: 'Pasado', temp_c: 9, condition: { text: 'Rain' } }
                ]
            },
            'bogota': {
                location: { name: 'Bogotá', country: 'Colombia', lat: 4.6097, lon: -74.0817 },
                current: { temp_c: 16, condition: { text: 'Cloudy', code: 1006 }, humidity: 65, wind_kph: 10 },
                forecast: [
                    { date: 'Hoy', temp_c: 16, condition: { text: 'Cloudy' } },
                    { date: 'Mañana', temp_c: 14, condition: { text: 'Rain' } },
                    { date: 'Pasado', temp_c: 19, condition: { text: 'Sunny' } }
                ]
            }
        };
    }

    async getCurrentWeather(query) {
        // Simulamos latencia de red de 500ms
        await new Promise(resolve => setTimeout(resolve, 500));

        const normalizedQuery = query.toLowerCase().trim();
        const data = this.mockDatabase[normalizedQuery];

        if (!data) {
            // Devolvemos un clima aleatorio si la ciudad no está en en nuestro "mock db"
            return {
                location: { name: query, country: 'Unknown', lat: 0, lon: 0 },
                current: {
                    temp_c: Math.floor(Math.random() * 35),
                    condition: { text: ['Sunny', 'Rain', 'Cloudy', 'Snow'][Math.floor(Math.random() * 4)], code: 1000 },
                    humidity: Math.floor(Math.random() * 100),
                    wind_kph: Math.floor(Math.random() * 40)
                },
                forecast: [
                    { date: 'Mañana', temp_c: Math.floor(Math.random() * 35), condition: { text: ['Sunny', 'Rain', 'Cloudy'][Math.floor(Math.random() * 3)] } },
                    { date: 'Pasado', temp_c: Math.floor(Math.random() * 35), condition: { text: ['Sunny', 'Rain', 'Cloudy'][Math.floor(Math.random() * 3)] } }
                ]
            };
        }

        return data;
    }
}
