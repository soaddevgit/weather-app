const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export const weatherService = {
    async getCurrentWeather(city) {
        try {
            const response = await fetch(`${API_URL}/weather/current?q=${encodeURIComponent(city)}`);
            const data = await response.json();

            if (!data.success) {
                throw new Error(data.error || 'Error fetching weather data');
            }

            return data.data;
        } catch (error) {
            console.error('Weather Service Error:', error);
            throw error;
        }
    }
};
