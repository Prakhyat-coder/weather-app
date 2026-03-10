let apiKey = "6f794f5367840c4bacd0d4adc0aff015";

async function getWeather(){

let city = document.getElementById("city").value;

let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

let response = await fetch(url);
let data = await response.json();

displayCurrentWeather(data);

getForecast(city);

}


function displayCurrentWeather(data){

document.getElementById("current-weather").innerHTML = `
<h2>${data.name}</h2>
<img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
<p>${data.weather[0].description}</p>
<p>Temperature: ${data.main.temp}°C</p>
<p>Humidity: ${data.main.humidity}%</p>
<p>Wind: ${data.wind.speed} m/s</p>
`;

}


async function getForecast(city){

let url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

let response = await fetch(url);
let data = await response.json();

let forecastHTML = "";

for(let i=0;i<data.list.length;i+=8){

let day = data.list[i];

forecastHTML += `
<div class="card">
<p>${day.dt_txt.split(" ")[0]}</p>
<img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png">
<p>${day.main.temp}°C</p>
<p>${day.weather[0].description}</p>
</div>
`;

}

document.getElementById("forecast").innerHTML = forecastHTML;
}
function getLocationWeather(){

navigator.geolocation.getCurrentPosition(async position => {

let lat = position.coords.latitude;
let lon = position.coords.longitude;

let url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

let response = await fetch(url);
let data = await response.json();

displayCurrentWeather(data);

getForecast(data.name);

});

}
