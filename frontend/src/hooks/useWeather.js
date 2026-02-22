import { useState, useCallback } from 'react';
import { weatherService } from '../services/api';

// Función utilitaria sencilla para el localStorage
const getSearchHistory = () => {
    try {
        const history = localStorage.getItem('weather_history');
        return history ? JSON.parse(history) : [];
    } catch {
        return [];
    }
};

const saveToHistory = (city) => {
    try {
        let history = getSearchHistory();
        // Remover si ya existe para ponerlo al principio
        history = history.filter(item => item.toLowerCase() !== city.toLowerCase());
        history.unshift(city);
        // Guardar solo los últimos 5
        localStorage.setItem('weather_history', JSON.stringify(history.slice(0, 5)));
    } catch (err) {
        console.error('Error saving to history', err);
    }
};

export const useWeather = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [history, setHistory] = useState(getSearchHistory());

    const searchCity = useCallback(async (city) => {
        if (!city || city.trim().length === 0) return;

        setLoading(true);
        setError(null);

        try {
            const weatherData = await weatherService.getCurrentWeather(city);
            setData(weatherData);
            saveToHistory(weatherData.location);
            setHistory(getSearchHistory());
        } catch (err) {
            setError(err.message || 'No se pudo obtener el clima');
        } finally {
            setLoading(false);
        }
    }, []);

    return { data, loading, error, history, searchCity };
};
