const searchButton = document.getElementById('search-btn');
const cityInput = document.getElementById('city-input');
const weatherResult = document.getElementById('weather-result');
const errorMessage = document.getElementById('error-message');

const cityName = document.getElementById('city-name');
const weatherIcon = document.getElementById('weather-icon');
const temperature = document.getElementById('temperature');
const weatherDescription = document.getElementById('weather-description');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('wind-speed');

const apiKey = "a9927fdfb303437795d112411251810";

searchButton.addEventListener('click' ,()=>{
    const city = cityInput.value;
    if(city){
        getWeather(city);
    }
})

cityInput.addEventListener('keypress', (event)=>{
    if(event.key==='Enter'){
        const city = cityInput.value;
        if(city){
            getWeather(city);
        }
    }
})

async function getWeather(city) {
    // clearing previous results and errors
    weatherResult.style.display='none';
    errorMessage.style.display='none';
    const apiUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

    try{
        const response  = await fetch(apiUrl);
        // await tells the function to wait till the api fetch the data
        if(!response.ok){
            const errorData = await response.json();
            throw new Error(errorData.error.message);
        }
        const data = await response.json();
        displayWeather(data);
    }
    catch(error){
        displayError(error.message);
    }
}

function displayWeather(data){
    const city = data.location.name;
    const temp = Math.round(data.current.temp_c);
    const description = data.current.condition.text;
    const iconUrl = data.current.condition.icon; // This API gives a full URL
    const humidityValue = data.current.humidity;
    const windValue = data.current.wind_kph; 

    cityName.textContent = city;
    weatherIcon.src = iconUrl; // No need to build the URL, it's provided
    weatherIcon.alt = description;
    temperature.textContent = `${temp}°C`;
    weatherDescription.textContent = description;
    humidity.textContent = `${humidityValue}%`;
    windSpeed.textContent = `${windValue} kph`; // Show kph
    // show the results
    weatherResult.style.display = 'block';
}
function displayError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    weatherResult.style.display = 'none';
}