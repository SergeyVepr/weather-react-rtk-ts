import {createSlice} from "@reduxjs/toolkit";
import {fetchWeather} from "../api/fetchWeather.ts";


const messageSlice = createSlice({
    name: "message",
    initialState: 'Enter city name' as string,
    reducers: {},
    extraReducers: builder => builder
        .addCase(fetchWeather.pending, () => 'loading')
        .addCase(fetchWeather.rejected, () => 'Ops...Fail try again')
        .addCase(fetchWeather.fulfilled, () => '')
})


export default messageSlice.reducer;