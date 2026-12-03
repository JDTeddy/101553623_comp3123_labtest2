import React, { useState } from 'react';

const QUICK_CITIES = ['Toronto', 'Vancouver', 'London', 'Tokyo', 'Mumbai'];


export default function SearchBar({ onSearch, loading }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const city = text.trim();
    if (city) {
      onSearch(city);
      setText('');
    }
  };

  
  return (
    <div className="search">
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search city, e.g. Paris or Paris,FR"
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-label="City name"
        />
        <button type="submit" disabled={loading}>
          {loading ? '…' : 'Search'}
        </button>
      </form>
      <div className="quick-cities">
        {QUICK_CITIES.map((name) => (
          <button key={name} type="button" onClick={() => onSearch(name)}>
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}