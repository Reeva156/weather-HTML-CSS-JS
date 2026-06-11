let selected = null;

// 🔎 city suggestions
async function searchCities() {
  const query = document.getElementById("search").value;
  const dropdown = document.getElementById("dropdown");

  if (!query) {
    dropdown.style.display = "none";
    return;
  }

  const res = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${query}&count=5&language=en`,
  );

  const data = await res.json();
  dropdown.innerHTML = "";

  if (!data.results) {
    dropdown.style.display = "none";
    return;
  }

  data.results.forEach((city) => {
    const div = document.createElement("div");
    div.innerText = `${city.name}, ${city.country}`;

    div.onclick = () => {
      document.getElementById("search").value = city.name;
      selected = city;
      dropdown.style.display = "none";
    };

    dropdown.appendChild(div);
  });

  dropdown.style.display = "block";
}

// 🔘 button click search
async function searchWeather() {
  const query = document.getElementById("search").value;
  const dropdown = document.getElementById("dropdown");

  dropdown.style.display = "none";

  let city = selected;

  // if user didn't click suggestion, fetch again
  if (!city || city.name.toLowerCase() !== query.toLowerCase()) {
    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${query}&count=1&language=en`,
    );

    const data = await res.json();

    if (!data.results) {
      alert("City not found!");
      return;
    }

    city = data.results[0];
  }

  const weatherRes = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current_weather=true`,
  );

  const weather = await weatherRes.json();
  const w = weather.current_weather;

  document.getElementById("city").innerText = `${city.name}, ${city.country}`;
  document.getElementById("temp").innerText = w.temperature + "°C";
  document.getElementById("wind").innerText = "Wind: " + w.windspeed + " km/h";
  document.getElementById("time").innerText = "Time: " + w.time;
}

// close dropdown when clicking outside
document.addEventListener("click", (e) => {
  if (!e.target.closest(".search-box")) {
    document.getElementById("dropdown").style.display = "none";
  }
});
