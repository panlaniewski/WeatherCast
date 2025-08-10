import React, { useState } from 'react'
import './App.scss'
import Button from './components/UI/button/Button'
import Input from './components/UI/input/Input'
import { weatherAPI } from './services/weatherService'
import WeatherCard from './components/WeatherCard/WeatherCard'

const App = () => {
    const [city, setCity] = useState('');
    const [searchCity, setSearchCity] = useState('');

    const { data: geoData, isLoading: isGeoLoading, error: geoError } = weatherAPI.useFetchGeoQuery(searchCity, {skip: !searchCity});
    const { data: weatherData, isLoading: isWeatherLoading, error: weatherError } = weatherAPI.useFetchWeatherQuery(
        geoData ? { lat: geoData[0].lat, lon: geoData[0].lon } : { lat: 0, lon: 0 },
        { skip: !geoData } 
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
                        <Button 
                            onClick={() => {
                                setSearchCity(city)
                                setCity('')
                            }}
                        >
                            Search
                        </Button>
                    </div>
                    <div className="page__content content">
                        {
                            isWeatherLoading ? <div style={{ paddingBottom: '13px' }}>Loading...</div>
                            : !weatherData ? <div style={{ paddingBottom: '13px' }}>No forecast...</div>
                            : (geoError || weatherError) ? <div style={{ paddingBottom: '13px' }}>Wrong city name</div>
                            : <div>
                                <p style={{ paddingBottom: '13px' }}>Forecast for today</p>
                            </div>
                        }
                        <WeatherCard city={searchCity} data={weatherData} />
                    </div>
                    <div className="page__footer"></div>
                </div>
            </main>
        </>
    )
}

export default App;
