import React from 'react';
import { iconUrl } from '../services/weatherService';
import { capitalize, cityDate, formatDay, formatFullDate, formatTemp } from '../utils/format';


export default function WeatherCard({ weather, unit }) {
  const { name, sys, dt, timezone, main } = weather;
  const condition = weather.weather[0];
  const date = cityDate(dt, timezone);

  
  return (
    <section className="weather-card">
      <div>
        <h2 className="day">{formatDay(date)}</h2>
        <p className="date">{formatFullDate(date)}</p>
        <p className="location">
          <span aria-hidden="true">📍</span> {name}, {sys.country}
        </p>
      </div>

      <img className="main-icon" src={iconUrl(condition.icon, '4x')} alt={condition.description} />

      <div>
        <p className="temp">{formatTemp(main.temp, unit)}</p>
        <p className="condition">{capitalize(condition.description)}</p>
        <p className="feels">Feels like {formatTemp(main.feels_like, unit)}</p>
      </div>
    </section>
  );
}