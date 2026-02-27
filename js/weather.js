const citySelect = document.getElementById("citySelect");
const fetchWeatherBtn = document.getElementById("fetchWeather");
const tempValue = document.getElementById("tempValue");
const windValue = document.getElementById("windValue");
const rainValue = document.getElementById("rainValue");
const advisoryText = document.getElementById("advisoryText");
const citySearch = document.getElementById("citySearch");
const searchWeatherBtn = document.getElementById("searchWeather");
const detectLocationBtn = document.getElementById("detectLocation");
const locationStatus = document.getElementById("locationStatus");
const weatherMap = document.getElementById("weatherMap");

const cities = {
  karachi: { name: "Karachi", lat: 24.8607, lon: 67.0011 },
  lahore: { name: "Lahore", lat: 31.5497, lon: 74.3436 },
  islamabad: { name: "Islamabad", lat: 33.6844, lon: 73.0479 },
  murree: { name: "Murree", lat: 33.9070, lon: 73.3943 },
  damankoh: { name: "Daman-e-Koh", lat: 33.7361, lon: 73.0648 },
  rawalpindi: { name: "Rawalpindi", lat: 33.6007, lon: 73.0679 },
  peshawar: { name: "Peshawar", lat: 34.0151, lon: 71.5249 },
  quetta: { name: "Quetta", lat: 30.1798, lon: 66.975 },
  multan: { name: "Multan", lat: 30.1575, lon: 71.5249 },
  faisalabad: { name: "Faisalabad", lat: 31.4504, lon: 73.135 },
  sialkot: { name: "Sialkot", lat: 32.4945, lon: 74.5229 },
  gujranwala: { name: "Gujranwala", lat: 32.1877, lon: 74.1945 },
  sukkur: { name: "Sukkur", lat: 27.7052, lon: 68.8574 },
  hyderabad: { name: "Hyderabad", lat: 25.3960, lon: 68.3578 },
  abbottabad: { name: "Abbottabad", lat: 34.1495, lon: 73.1995 },
  swat: { name: "Swat", lat: 35.2227, lon: 72.4258 },
  nathiagali: { name: "Nathia Gali", lat: 34.0758, lon: 73.3866 },
  gilgit: { name: "Gilgit", lat: 35.9208, lon: 74.3144 },
  skardu: { name: "Skardu", lat: 35.2971, lon: 75.6333 },
  chitral: { name: "Chitral", lat: 35.8516, lon: 71.7865 },
  bahawalpur: { name: "Bahawalpur", lat: 29.3956, lon: 71.6836 },
  sahiwal: { name: "Sahiwal", lat: 30.6682, lon: 73.1114 }
};

function buildAdvisory(temp, wind, rain) {
  const notes = [];
  if (temp >= 40) notes.push("High heat risk: stay hydrated and avoid sun exposure.");
  if (temp <= 5) notes.push("Cold conditions: wear layers and protect children.");
  if (wind >= 35) notes.push("Strong winds: secure loose items and drive carefully.");
  if (rain >= 10) notes.push("Heavy rain: avoid flooded roads and low‑lying areas.");

  if (!notes.length) {
    return "Conditions look stable. Stay aware of local updates.";
  }
  return notes.join(" ");
}

function setLoading() {
  tempValue.textContent = "Loading...";
  windValue.textContent = "Loading...";
  rainValue.textContent = "Loading...";
  advisoryText.textContent = "Updating...";
}

function setError(message) {
  tempValue.textContent = "Unavailable";
  windValue.textContent = "Unavailable";
  rainValue.textContent = "Unavailable";
  advisoryText.textContent = message;
}

function setLocationStatus(message) {
  if (locationStatus) {
    locationStatus.textContent = message;
  }
}

async function fetchWeatherByCoords(cityName, lat, lon) {
  setLoading();
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,precipitation&timezone=Asia%2FKarachi`;
    const response = await fetch(url);
    const data = await response.json();
    const current = data.current || {};

    const temp = current.temperature_2m ?? "--";
    const wind = current.wind_speed_10m ?? "--";
    const rain = current.precipitation ?? "--";

    tempValue.textContent = `${temp} °C in ${cityName}`;
    windValue.textContent = `${wind} km/h`;
    rainValue.textContent = `${rain} mm`;
    advisoryText.textContent = buildAdvisory(Number(temp), Number(wind), Number(rain));
    if (lat && lon) {
      setLocationStatus(`Using coordinates: ${Number(lat).toFixed(4)}, ${Number(lon).toFixed(4)}.`);
    }
  } catch (error) {
    setError("Weather service unavailable. Please try again.");
  }
}

async function reverseGeocode(lat, lon) {
  try {
    const url = `https://geocoding-api.open-meteo.com/v1/reverse?latitude=${lat}&longitude=${lon}&count=1&language=en&format=json`;
    const response = await fetch(url);
    const data = await response.json();
    const place = data?.results?.[0];
    if (!place) return "Your location";
    return place.name || "Your location";
  } catch (error) {
    return "Your location";
  }
}

function initWeatherMap() {
  if (!weatherMap || typeof L === "undefined") return;

  const map = L.map("weatherMap", {
    scrollWheelZoom: false
  }).setView([30.3753, 69.3451], 5);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);

  let marker = null;

  map.on("click", async (event) => {
    const { lat, lng } = event.latlng;
    if (marker) marker.remove();
    marker = L.marker([lat, lng]).addTo(map);
    const placeName = await reverseGeocode(lat, lng);
    await fetchWeatherByCoords(placeName, lat, lng);
  });
}

async function detectLocationWeather() {
  if (!navigator.geolocation) {
    setError("Location not supported by this browser.");
    setLocationStatus("Location services are not available.");
    return;
  }

  setLocationStatus("Detecting your location...");
  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const { latitude, longitude } = position.coords;
      const placeName = await reverseGeocode(latitude, longitude);
      await fetchWeatherByCoords(placeName, latitude, longitude);
    },
    (error) => {
      const message = error.code === 1
        ? "Location permission denied. Please allow access."
        : "Unable to detect location. Try again.";
      setError(message);
      setLocationStatus(message);
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
  );
}

async function fetchWeather() {
  const key = citySelect.value;
  const city = cities[key];
  if (!city) return;
  await fetchWeatherByCoords(city.name, city.lat, city.lon);
}

async function searchCityWeather() {
  const query = citySearch?.value.trim();
  if (!query) {
    setError("Please enter a city name in Pakistan.");
    return;
  }

  setLoading();
  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=en&format=json&country=PK`;
    const response = await fetch(url);
    const data = await response.json();
    const result = data?.results?.[0];

    if (!result) {
      setError("City not found in Pakistan. Try another city.");
      return;
    }

    await fetchWeatherByCoords(result.name, result.latitude, result.longitude);
  } catch (error) {
    setError("City search failed. Please try again.");
  }
}

fetchWeatherBtn?.addEventListener("click", fetchWeather);
searchWeatherBtn?.addEventListener("click", searchCityWeather);
citySearch?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") searchCityWeather();
});
detectLocationBtn?.addEventListener("click", detectLocationWeather);
initWeatherMap();
