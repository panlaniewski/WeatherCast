import { combineReducers, configureStore } from "@reduxjs/toolkit";;
import weatherSlice from "./reducers/weatherSlice";
import { weatherAPI } from "../services/weatherService";

const rootReducer = combineReducers({
    // weather: weatherSlice,
    [weatherAPI.reducerPath]: weatherAPI.reducer
})

export const setupStore = () => {
    return configureStore({
        reducer: rootReducer,
        middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(weatherAPI.middleware)
    })
}