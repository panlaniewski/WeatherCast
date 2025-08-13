import { createSlice } from "@reduxjs/toolkit";
import { fetchWeather } from "./fetchWeather";

export const weatherSlice = createSlice({
    name: 'weather',
    initialState: {
        weather: {},
        isLoading: false,
        error: ''
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchWeather.fulfilled.type, (state, action) => {
                state.isLoading = false;
                state.error = '';
                state.weather = action.payload
            })
            .addCase(fetchWeather.pending.type, (state, action) => {
                state.isLoading = true;
            })
            .addCase(fetchWeather.rejected.type, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
    }
})

export default weatherSlice.reducer;