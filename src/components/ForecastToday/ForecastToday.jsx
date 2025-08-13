import React from 'react'
import weatherIcons from '../../utils/weatherIcon'
import styles from './ForecastToday.module.scss'

const ForecastToday = ({data}) => {
    if (data) {
        const forecast = data.list.slice(1, 5);
        const getTime = (data) => new Date(data).toLocaleTimeString('en-US', { hour: "2-digit", minute: "2-digit" })
        return (
            <div className={styles.wrapper}>
                {forecast.map(item => 
                    <div key={item.dt} className={styles.content}>
                        <span className={styles.date}>{getTime(item.dt_txt)}</span>
                        <img src={weatherIcons[item.weather[0].icon]} alt="weather icon today" />
                        <span className={styles.temp}>{Math.round(item.main.temp)}°C</span>
                        <span className={styles.wind}>W: {item.wind.speed} km/h</span>
                        <span className={styles.humidity}>H: {item.main.humidity}%</span>
                    </div>
                )}
            </div>
        )
    }
}

export default ForecastToday
