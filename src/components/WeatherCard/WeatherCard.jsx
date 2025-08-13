import React from 'react'
import styles from './WeatherCard.module.scss'
import weatherIcons from '../../utils/weatherIcon'

const WeatherCard = ({city, data}) => {
    if (data) {
        const forecast = data.list[0]
        const date = new Date(forecast.dt_txt).toLocaleTimeString('en-US', {
            day: 'numeric',
            month: 'short',
            hour: "2-digit", 
            minute: "2-digit"
        })
        const weatherIcon = weatherIcons[forecast.weather[0].icon] || clearDayIcon;

        return (
            <div className={styles.card}>
                <div className={styles.head}>
                    <h2 className={styles.city}>{city}, {data.city.country}</h2>
                    <p className={styles.date}>{date}</p>
                </div>
                <div className={styles.content}>
                    <img src={weatherIcon} alt="Weaher icon" />
                    <div className={styles.weather}>
                        <h3 className={styles.temp}>{Math.round(forecast.main.temp)}°C</h3>
                        <p className={styles.feelslike}>Feels like {Math.round(forecast.main.feels_like)}°C</p>
                        <p className={styles.desc}>{forecast.weather[0].main}</p>
                    </div>
                </div>
                <div className={styles.add}>
                    <p style={{ fontSize: '28px' }}>Wind: {forecast.wind.speed} km/h</p>
                    <p style={{ fontSize: '28px' }}>Humidity: {forecast.main.humidity}%</p>
                </div>
            </div>
        )
    }
}

export default WeatherCard
