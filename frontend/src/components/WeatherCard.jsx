import React from 'react';

export const WeatherCard = ({ data }) => {
    if (!data) return null;

    const getConditionType = (conditionText) => {
        const text = conditionText.toLowerCase();
        if (text.includes('rain') || text.includes('drizzle')) return 'rain';
        if (text.includes('sun') || text.includes('clear')) return 'sun';
        if (text.includes('cloud')) return 'cloud';
        return 'cloud'; // default
    };

    const conditionType = getConditionType(data.condition);

    return (
        <div className="WeatherCard">
            <div className="WeatherCard__header">
                <h2 className="WeatherCard__location">
                    {data.location}, <span className="WeatherCard__country">{data.country}</span>
                </h2>
            </div>

            <div className="WeatherCard__main">
                <div className={`WeatherIcon icon-${conditionType}`}>
                    {conditionType === 'sun' && <div className="sun"></div>}
                    {conditionType === 'cloud' && <div className="cloud"></div>}
                    {conditionType === 'rain' && (
                        <>
                            <div className="cloud"></div>
                            <div className="rain-drops">
                                <span className="drop"></span>
                                <span className="drop"></span>
                                <span className="drop"></span>
                                <span className="drop"></span>
                            </div>
                        </>
                    )}
                </div>
                <h1 className="WeatherCard__temp">{data.temperatureText}</h1>
                <p className="WeatherCard__condition">{data.condition}</p>
            </div>

            <div className="WeatherCard__details">
                <div className="detail-box">
                    <span className="detail-label">Humedad</span>
                    <span className="detail-value">{data.humidity}%</span>
                </div>
                <div className="detail-box">
                    <span className="detail-label">Viento</span>
                    <span className="detail-value">{data.wind} km/h</span>
                </div>
            </div>
        </div>
    );
};
