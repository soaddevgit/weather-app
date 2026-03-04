import React from 'react';

// Reutilizamos el helper visual para el mini-icono
const getConditionType = (conditionText) => {
    const text = conditionText.toLowerCase();
    if (text.includes('rain') || text.includes('drizzle')) return 'rain';
    if (text.includes('sun') || text.includes('clear')) return 'sun';
    return 'cloud';
};

export const ForecastRow = ({ forecast }) => {
    if (!forecast || forecast.length === 0) return null;

    return (
        <div className="ForecastRow">
            {forecast.map((day, idx) => {
                const type = getConditionType(day.condition);

                return (
                    <div className="ForecastCard" key={idx}>
                        <h4 className="ForecastCard__date">{day.date}</h4>
                        <div className={`ForecastCard__icon mini-icon-${type}`}>
                            {type === 'sun' && <div className="mini-sun"></div>}
                            {type === 'cloud' && <div className="mini-cloud"></div>}
                            {type === 'rain' && (
                                <>
                                    <div className="mini-cloud"></div>
                                    <div className="mini-rain-drops">
                                        <span className="mini-drop"></span>
                                        <span className="mini-drop"></span>
                                        <span className="mini-drop"></span>
                                    </div>
                                </>
                            )}
                        </div>
                        <p className="ForecastCard__temp">{day.temperatureText}</p>
                        <p className="ForecastCard__cond">{day.condition}</p>
                    </div>
                );
            })}
        </div>
    );
};
