import { useEffect } from 'react';
import { WeatherCard } from './components/WeatherCard';
import { ForecastRow } from './components/ForecastRow';
import { SearchBar } from './components/SearchBar';
import { AmbientBackground } from './components/AmbientBackground';
import { useWeather } from './hooks/useWeather';
import './index.css';

function App() {
    const { data, loading, error, history, searchCity } = useWeather();

    // Geolocalización inicial
    useEffect(() => {
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    // Por simplicidad de la app mockeada localmente, si nos da coordenadas 
                    // buscaremos "Madrid" como default de prueba en lugar de un Reverse Geocoding real
                    // En la fase final usaríamos una API que reciba Lat/Lon
                    searchCity('Madrid');
                },
                (err) => {
                    console.log("Geolocalización rechazada/fallida. Fallback a búsqueda manual.");
                }
            );
        }
    }, [searchCity]);

    // Efecto visual dinámico HSL basado en el clima
    useEffect(() => {
        if (data && data.condition) {
            const condition = data.condition.toLowerCase();
            const body = document.body;

            // Quitar clases previas
            body.className = '';

            if (condition.includes('rain') || condition.includes('drizzle')) {
                body.classList.add('theme-rainy');
            } else if (condition.includes('sun') || condition.includes('clear')) {
                body.classList.add('theme-sunny');
            } else {
                body.classList.add('theme-cloudy'); // Default fallback
            }
        }
    }, [data]);

    return (
        <>
            <AmbientBackground />
            <div className="App">
                <header className="App-header">
                    <h1 className="App-title">Weather<span className="App-title-highlight">Now</span></h1>

                    <SearchBar onSearch={searchCity} history={history} />

                    {loading && <div className="Loader">Buscando el mejor clima...</div>}

                    {error && <div className="ErrorPanel">Oops: {error}</div>}

                    {!loading && !error && data && (
                        <div className="ResultsContainer">
                            <WeatherCard data={data} />
                            <ForecastRow forecast={data.forecast} />
                        </div>
                    )}

                    {!loading && !error && !data && (
                        <div className="EmptyState">
                            Ingresa una ciudad para ver el reporte del tiempo con estilo Premium.
                        </div>
                    )}
                </header>
            </div>
        </>
    );
}

export default App;
