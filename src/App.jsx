import React, { useState } from 'react'
import './App.scss'
import Button from './components/UI/button/Button'
import Input from './components/UI/input/Input'
import { weatherAPI } from './services/weatherService'
import WeatherCard from './components/WeatherCard/WeatherCard'
import ForecastToday from './components/ForecastToday/ForecastToday'
import ForecastWeek from './components/ForecastWeek/ForecastWeek'

const App = () => {
    const [city, setCity] = useState('');
    const [searchCity, setSearchCity] = useState('');

    const { data: geoData, isLoading: isGeoLoading, error: geoError } = weatherAPI.useFetchGeoQuery(
        searchCity, { skip: !searchCity }
    );
    
    const location = geoData?.[0] ? { lat: geoData[0].lat, lon: geoData[0].lon } : null;
    
    const { data: weatherData, isLoading: isWeatherLoading, error: weatherError } = weatherAPI.useFetchWeatherQuery(
        location || { lat: 0, lon: 0 }, 
        { skip: !location }
    );

    const handleSearch = () => {
        if (city.trim()) { 
            setSearchCity(city);
            setCity('');
        }
    };
    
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
                        <Button onClick={handleSearch}>
                            Search
                        </Button>
                    </div>
                    <div className="page__content content">
                        {isGeoLoading || isWeatherLoading ? <div className='content__start'>Loading...</div>
                            : geoError || weatherError ? <div className='content__start content__error'>Wrong city or forecast error</div>
                            : geoData?.length === 0 ? <div className='content__start content__error'>Wrong city name</div> // Добавили проверку на пустой geoData
                            : !geoData ? <div className='content__start'>No forecast for today. Try enter your city</div>
                            : 
                            <>
                                <p className='content__title'>Forecast for today</p>
                                <div className="content__forecast">  
                                    <WeatherCard city={searchCity} data={weatherData} />
                                    <ForecastToday data={weatherData} />
                                </div>
                            </>
                        }
                    </div>
                    <div className="page__footer">
                        <ForecastWeek data={weatherData} />
                    </div>
                </div>
            </main>
            <footer className="footer">by panlaniewski</footer>
        </>
    )
}

export default App;
