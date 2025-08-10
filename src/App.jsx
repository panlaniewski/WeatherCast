import React, { useState } from 'react'
import './App.scss'
import Button from './components/UI/button/Button'
import Input from './components/UI/input/Input'
import { weatherAPI } from './services/weatherService'

const App = () => {
    const [city, setCity] = useState('');
    const [searchCity, setSearchCity] = useState('');

    const { data: geoData, isLoading: isGeoLoading } = weatherAPI.useFetchGeoQuery(searchCity, {skip: !searchCity},);
    const { data: weatherData, isLoading: isWeatherLoading} = weatherAPI.useFetchWeatherQuery(
        geoData?.[0] ? { lat: geoData[0].lat, lon: geoData[0].lon } : { lat: 0, lon: 0 },
        { skip: !geoData?.[0] } 
    );

    return (
        <>
            <header className="header">
                <div className="header__container">WeatherCast</div>
            </header>
            <main className="page">
                <div className="page__container">
                    <div className="page__search search">
                        <Input 
                            value={city}
                            onChange={e => setCity(e.target.value)}
                            type="text" 
                            style={{ flex: '1 1 auto' }} 
                            placeholder="Enter your city..." 
                        />
                        <Button onClick={() => setSearchCity(city)}>Search</Button>
                    </div>
                    <div className="page__content content">
                        {isWeatherLoading ? (<div>Loading...</div>) 
                            : !weatherData ? (<div>No forecast...</div>) 
                            : (<div>
                                <h2>{weatherData.name}</h2>
                                <p>Температура: {Math.round(weatherData.main.temp - 273)}°C</p>
                                <p>Погода: {weatherData.weather[0].description}</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </>
    )
}

export default App;
