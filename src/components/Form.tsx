import {useAppDispatch} from "../app/hooks.ts";
import type {FormEvent} from "react";
import {setCity} from "../features/city/citySlice.ts";


const Form = () => {
    const dispatch = useAppDispatch();

    const getCity = (e:FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const city = String(formData.get('city') ?? '').trim();
        if (city) {
            dispatch(setCity(city.toLowerCase()));
        }
    }
    return (
        <form onSubmit={getCity}>
            <input name={'city'} type="text" placeholder="City name"/>
            <button type={'submit'}>Get Weather</button>
        </form>
    );
};

export default Form;