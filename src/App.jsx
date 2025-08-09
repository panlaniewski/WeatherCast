import React, { useEffect } from 'react'
import './App.scss'
import { useDispatch, useSelector } from 'react-redux'
import { fetchWeather } from './store/reducers/fetchWeather'
import WeatherContainer from './components/WeatherContainer'

const App = () => {
    // const dispatch = useDispatch()
    // const {weather, isLoading, error} = useSelector(state => state.weather)

    // useEffect(() => {
    //     dispatch(fetchWeather())
    // }, [])
    // console.log(weather)
    return (
        <>
            <header className="header">
                <div className="header__container">WeatherCast</div>
            </header>
            <main className="page">
                <div className="page__container">
                    <WeatherContainer />
                </div>
            </main>
        </>
    )
}

export default App;
