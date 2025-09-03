import {createApi} from "@reduxjs/toolkit/query/react";
import {fetchBaseQuery} from "@reduxjs/toolkit/query";
import {api_key, base_url} from "../../utils/constants.ts";
import type {WeatherInfo, WeatherInfoResponse} from "../../utils/types";

//TODO HomeWork 3 Propose ideas: how Refetch weather info after user defined timeout
export const weatherApi = createApi({
    reducerPath: 'weatherApi',
    baseQuery: fetchBaseQuery({baseUrl: base_url}),
    //TODO reftchOnMountOrargChange
    refetchOnMountOrArgChange: false,
    endpoints: builder => ({
        getWeatherByCity: builder.query<WeatherInfo, string>({
            query: city => `?q=${city}&appid=${api_key}&units=metric`,
            //TODO homeWork 1 Learn keepUnusedDataFor
            keepUnusedDataFor: 10,
            transformResponse: (data: WeatherInfoResponse) : WeatherInfo => ({
                country: data.sys.country,
                city: data.name,
                temp:data.main.temp,
                pressure: data.main.pressure,
                sunset: new Date(data.sys.sunset * 1000).toLocaleDateString()
            })
        })
    }),
});

export const {useGetWeatherByCityQuery} = weatherApi;