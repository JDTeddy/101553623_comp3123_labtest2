import React, { useEffect, useState } from 'react';
import './App.css';
import { themeFor } from './utils/format';
import SearchBar from './components/SearchBar';
import UnitToggle from './components/UnitToggle';
import WeatherCard from './components/WeatherCard';
import WeatherDetails from './components/WeatherDetails';
import { getWeather$ } from './services/weatherService';


function App() {
  const [city, setCity] = useState('Toronto');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [demo, setDemo] = useState(false);
  const [unit, setUnit] = useState('C');



  useEffect(() => {
    setLoading(true);
    setError('');

    const subscription = getWeather$(city).subscribe((result) => {
      if (result.error) {
        setError(result.error);
      } else {
        setWeather(result.current);
        setDemo(Boolean(result.demo));
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [city]);



  return (
    <div className={`app ${themeFor(weather)}`}>
      <header className="app-header">
        <h1>
          Weather <strong>Forecast</strong>
        </h1>
        <div className="toolbar">
            <SearchBar onSearch={setCity} loading={loading} />
            <UnitToggle unit={unit} onChange={setUnit} />
        </div>
      </header>


      {demo && (
        <p className="notice">
          Demo mode: no API key found, showing the sample response. Add
          REACT_APP_OPENWEATHER_API_KEY to .env to load live data.
        </p>
      )}
      {error && <p className="notice error">{error}</p>}

      {weather && (
        <main className={`panel ${loading ? 'is-loading' : ''}`}>
          <WeatherCard weather={weather} unit={unit} />
          <section className="panel-right">
            <WeatherDetails weather={weather} unit={unit} />
          </section>
        </main>
      )}

      <footer className="app-footer">
        Data from{' '}
        <a href="https://openweathermap.org/" target="_blank" rel="noreferrer">
        OpenWeatherMap
        </a>{' '}
        · COMP 3123 Lab Test 2 · 101553623
      </footer>

      {!weather && loading && <p className="notice">Loading weather…</p>}
    </div>
  );
}

export default App;