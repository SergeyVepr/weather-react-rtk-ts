import {fetchWeather} from "../features/api/fetchWeather.ts";
import {useAppDispatch} from "../app/hooks.ts";
import type {FormEvent} from "react";


const Form = () => {
    const dispatch = useAppDispatch();

    const getCity = (e:FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const city = e.currentTarget.city.value.trim();
        dispatch(fetchWeather(city));
    }
    return (
        <form onSubmit={getCity}>
            <input name={'city'} type="text" placeholder="City name"/>
            <button type={'submit'}>Get Weather</button>
        </form>
    );
};

export default Form;