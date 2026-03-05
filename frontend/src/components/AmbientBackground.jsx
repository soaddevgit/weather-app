import React from 'react';
import '../index.css';

export const AmbientBackground = () => {
    return (
        <>
            {/* Textura de ruido suave */}
            <div className="noise-overlay"></div>

            {/* Esferas de luz flotantes */}
            <div className="blob blob-1"></div>
            <div className="blob blob-2"></div>
            <div className="blob blob-3"></div>
        </>
    );
};
