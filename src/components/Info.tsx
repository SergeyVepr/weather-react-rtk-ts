import {useAppSelector} from "../app/hooks.ts";
import type {RootState} from "../app/store.ts";


const Info = () => {
    const city = useAppSelector<RootState, string>(state => state.weather.city);

    return (

        <div>
            <h1>Weather application</h1>\
            {!city ? <p>Your city weather </p> : <p> Your city, {city}</p>}

        </div>
    );
}

export default Info;