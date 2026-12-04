# Weather App

COMP 3123 Lab Test 2 – 101553623

A React app that shows the current weather for any city.

**Live app:** https://101553623-comp3123-labtest2.vercel.app/

## What it does

- Shows today's weather for Toronto when it opens
- Search for any city, or click a quick city button
- Shows temperature, weather icon, humidity, wind, sunrise, sunset and more
- Switch between °C and °F
- Background colour changes with the weather
- Shows an error if the city is not found

## API used

OpenWeatherMap current weather API:

`https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API key}`

Weather icons come from `https://openweathermap.org/img/wn/{icon}@2x.png`.

## How to run it

1. Clone the repo and install packages:
   `npm install`
2. Get a free API key from https://openweathermap.org
3. Create a `.env` file in the project folder with:
   `REACT_APP_OPENWEATHER_API_KEY=your_key_here`
4. Start the app:
   `npm start`

##  Screenshots

Home page

![Home](screenshots/toronto.png)

Searching a city

![Search](screenshots/search.png)

Fahrenheit

![Fahrenheit](screenshots/fahrenheit.png)

City not found

![Error](screenshots/error.png)

Postman API response

![Postman](screenshots/postman.png)

## React features used

- **useState** – stores the city, weather data, loading and errors
- **useEffect** – loads the weather when the app opens and when the city changes
- **Props** – pass the weather data from `App` to the other components
- **RxJS** – the API call is handled as an observable in `weatherService.js`
- **Class component** – `LocalClock` uses `componentDidMount` and `componentWillUnmount`
- **axios** – makes the API call

## Notes

- The API key is kept in `.env` and is not uploaded to GitHub. On Vercel it is added as an environment variable.
- The API gives temperatures in Kelvin, so the app converts them to °C or °F.
- If there is no API key, the app shows sample data and a "Demo mode" message.