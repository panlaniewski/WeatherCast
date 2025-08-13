import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const weatherAPI = createApi({
    reducerPath: 'weatherAPI',
    baseQuery: fetchBaseQuery({baseUrl: 'https://api.openweathermap.org'}),
    endpoints: (build) => ({
        fetchGeo: build.query({
            query: (city) => ({
                url: `/geo/1.0/direct?q=${city}&limit=1&appid=41ce0f771769a0c7d0030969049126f5`
            })
        }),
        fetchWeather: build.query({
            query: ({lat, lon}) => ({
                url: `data/2.5/forecast?lat=${lat}&lon=${lon}&appid=41ce0f771769a0c7d0030969049126f5&units=metric`
            })
        })
    })
})