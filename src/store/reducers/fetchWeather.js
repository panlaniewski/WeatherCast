import axios from "axios"
import { createAsyncThunk } from "@reduxjs/toolkit"

export const fetchWeather = createAsyncThunk(
    'weather/fetchAll',
    async (_, thunkAPI) => {
        try {
            const response = await axios.get('https://api.openweathermap.org/geo/1.0/direct?q=Berlin&limit=1&appid=41ce0f771769a0c7d0030969049126f5')
            return response.data
        } catch (error) {
            return thunkAPI.rejectWithValue("Server error")
        }
    }
)