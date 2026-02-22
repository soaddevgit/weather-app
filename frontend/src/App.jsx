import { useState } from 'react'
import './index.css'

function App() {
    const [data, setData] = useState({ state: 'loading' })

    return (
        <div className="App">
            <header className="App-header">
                <h1>Weather App (Premium)</h1>
                <p>Inicializando contenedores y UI</p>
            </header>
        </div>
    )
}

export default App
