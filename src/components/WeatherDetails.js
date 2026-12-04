import React from 'react';
import {
  cityDate,
  formatTemp,
  formatTime,
  formatWind,
  windDirection,
} from '../utils/format';


const Row = ({ label, value }) => (
  <div className="detail-row">
    <span className="detail-label">{label}</span>
    <span className="detail-value">{value}</span>
  </div>
);


export default function WeatherDetails({ weather, unit }) {
  const { main, wind, clouds, visibility, sys, timezone, coord } = weather;

  return (
    <div className="details">
      <Row label="Humidity" value={`${main.humidity} %`} />
      <Row label="Wind" value={`${formatWind(wind.speed)} ${windDirection(wind.deg)}`} />
      <Row label="Air pressure" value={`${main.pressure} hPa`} />
      <Row label="Max temp" value={formatTemp(main.temp_max, unit)} />
      <Row label="Min temp" value={formatTemp(main.temp_min, unit)} />
      <Row label="Visibility" value={`${(visibility / 1000).toFixed(1)} km`} />
      <Row label="Cloud cover" value={`${clouds.all} %`} />
      <Row label="Sunrise" value={formatTime(cityDate(sys.sunrise, timezone))} />
      <Row label="Sunset" value={formatTime(cityDate(sys.sunset, timezone))} />
      <Row label="Coordinates" value={`${coord.lat.toFixed(2)}, ${coord.lon.toFixed(2)}`} />
    </div>
  );
}