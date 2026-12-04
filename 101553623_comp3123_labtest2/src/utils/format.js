export const formatTemp = (kelvin, unit) => {
  const celsius = kelvin - 273.15;
  const value = unit === 'F' ? (celsius * 9) / 5 + 32 : celsius;
  return `${Math.round(value)}°${unit}`;
};


export const cityDate = (unixSeconds, offsetSeconds) =>
  new Date((unixSeconds + offsetSeconds) * 1000);


export const formatDay = (date) =>
  date.toLocaleDateString('en-CA', { weekday: 'long', timeZone: 'UTC' });


export const formatFullDate = (date) =>
  date.toLocaleDateString('en-CA', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });


export const formatTime = (date) =>
  date.toLocaleTimeString('en-CA', { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' });


export const formatWind = (speed) => `${Math.round(speed * 3.6)} km/h`;


export const windDirection = (deg) => {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(deg / 45) % 8];
};

export const capitalize = (text) =>
  text.replace(/\b\w/g, (c) => c.toUpperCase());


export const themeFor = (weather) => {
  if (!weather) return 'theme-clouds';
  const main = weather.weather[0].main.toLowerCase();
  const night = weather.weather[0].icon.endsWith('n');
  if (main === 'clear') return night ? 'theme-clear-night' : 'theme-clear-day';
  if (main === 'clouds') return night ? 'theme-clouds-night' : 'theme-clouds';
  if (main === 'rain' || main === 'drizzle') return 'theme-rain';
  if (main === 'thunderstorm') return 'theme-storm';
  if (main === 'snow') return 'theme-snow';
  return 'theme-mist';
};