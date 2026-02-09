const API_KEY = "YOUR_API_KEY";

const form = document.getElementById("weatherForm");
const weatherDiv = document.getElementById("weather");
const loading = document.getElementById("loading");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const location = document.getElementById("locationInput").value;
  const unit = document.getElementById("unitSelect").value;

  loading.classList.remove("hidden");
  weatherDiv.innerHTML = "";

  const data = await getWeather(location, unit);

  const processed = processWeather(data);

  displayWeather(processed);
});

async function getWeather(location, unit) {
  const response = await fetch(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=${unit}&key=${API_KEY}&contentType=json`
  );

  const data = await response.json();
  console.log(data);
  return data;
}

function processWeather(data) {
  return {
    address: data.resolvedAddress,
    temp: data.currentConditions.temp,
    conditions: data.currentConditions.conditions
  };
}

function displayWeather(weather) {
  loading.classList.add("hidden");

  weatherDiv.innerHTML = `
    <h2>${weather.address}</h2>
    <p>${weather.temp}°</p>
    <p>${weather.conditions}</p>
  `;

  changeBackground(weather.conditions);
}

function changeBackground(condition) {
  document.body.className = "";

  if (condition.includes("Rain")) {
    document.body.classList.add("rainy");
  } else if (condition.includes("Cloud")) {
    document.body.classList.add("cloudy");
  } else {
    document.body.classList.add("sunny");
  }
}
