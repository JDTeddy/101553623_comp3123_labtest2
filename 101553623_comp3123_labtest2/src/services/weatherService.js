import axios from 'axios';
import { from, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import Weather from '../data/weather_api_output.json';


const API_KEY = process.env.REACT_APP_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const hasApiKey = Boolean(API_KEY);


const toErrorMessage = (err, city) => {
  const status = err.response && err.response.status;
  if (status === 404) return `City "${city}" was not found. Check the spelling and try again.`;
  if (status === 401) return 'The API key was rejected. Check REACT_APP_OPENWEATHER_API_KEY.';
  return 'Could not load weather data. Please try again.';
};


export const getWeather$ = (city) => {
  if (!API_KEY) {
    return of({ current: Weather, error: null, demo: true });
  }

  const params = { q: city, appid: API_KEY };

  return from(axios.get(`${BASE_URL}/weather`, { params })).pipe(
    map((res) => {
      console.log(res.data);
      return { current: res.data, error: null };
    }),
    catchError((err) => of({ current: null, error: toErrorMessage(err, city) }))
  );
};


export const iconUrl = (icon, size = '2x') =>
  `https://openweathermap.org/img/wn/${icon}@${size}.png`;