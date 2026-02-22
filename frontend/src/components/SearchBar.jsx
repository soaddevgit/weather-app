import React, { useState } from 'react';

export const SearchBar = ({ onSearch, history }) => {
    const [query, setQuery] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query);
            setQuery(''); // Limpiar después de buscar
        }
    };

    return (
        <div className="SearchContainer">
            <form onSubmit={handleSubmit} className="SearchContainer__form">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Buscar una ciudad..."
                    className="SearchContainer__input"
                />
                <button type="submit" className="SearchContainer__btn">
                    Buscar
                </button>
            </form>

            {history && history.length > 0 && (
                <div className="SearchHistory">
                    <span className="SearchHistory__title">Búsquedas recientes:</span>
                    <div className="SearchHistory__pills">
                        {history.map((city, idx) => (
                            <button
                                key={idx}
                                className="SearchHistory__pill"
                                onClick={() => onSearch(city)}
                            >
                                {city}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};
