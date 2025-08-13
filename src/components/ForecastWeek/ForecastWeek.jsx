import React from 'react'
import weatherIcons from '../../utils/weatherIcon'
import styles from './ForecastWeek.module.scss'

const ForecastWeek = ({data}) => {
    if (data) {
        const forecast = data.list.filter((item, index) => index % 8 === 0).slice(0, 5)
        const getDate = (data) => new Date(data).toLocaleDateString('en-US', { day: 'numeric', month: 'short' })
        const getDay = (data) => new Date(data).toLocaleDateString('en-US', { weekday: "long" })
        return (
            <div style={{paddingTop: '48px '}}>
                <p className='content__title'>5 day forecast</p>
                <div className={styles.wrapper}>
                    {forecast.map(item =>
                       <div key={item.dt} className={styles.content}>
                            <span className={styles.date}>{getDate(item.dt_txt)}</span>
                            <span className={styles.day}>{getDay(item.dt_txt)}</span>
                            <img src={weatherIcons[item.weather[0].icon]} alt="week forecast icon" />
                            <span className={styles.temp}>{Math.round(item.main.temp)}°C</span>
                       </div> 
                    )}
                </div>
            </div>
            )
        }
    }
    
export default ForecastWeek
