const input = document.querySelector("#search-container input");
const searchBtn = document.querySelector("#search-container button");
const div = document.querySelector("#results");

const errorMessage = document.getElementById("error-message");
const errorText = document.getElementById("error-text");
const dismissErrorBtn = document.getElementById("dismiss-error");

dismissErrorBtn.addEventListener("click", () => {
  errorMessage.style.display = "none";
});

function fetchWeather(query = "johannesburg") {
  // Clear previous results and errors
  div.innerHTML = "";
  errorMessage.style.display = "none";
  loading.style.display = "block"; // Show loading spinner

  fetch(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${query}?unitGroup=metric&key=FZ7J9ZVW352KT8SEQQKYRW5CZ&contentType=json`,
    { mode: "cors" }
  )
    .then(response => {
      if (!response.ok) throw new Error("Invalid location or network error");
      return response.json();
    })
    .then(data => {
      loading.style.display = "none";

      const card = document.createElement("div");
      card.className = "weather-card";

      const location = document.createElement("h2");
      location.textContent = query.toUpperCase();

      const min = document.createElement("p");
      const current = document.createElement("p");
      const max = document.createElement("p");

      min.textContent = `Min: ${data.days[0].feelslikemin}℃`;
      current.textContent = `Current: ${data.days[0].feelslike}℃`;
      max.textContent = `Max: ${data.days[0].feelslikemax}℃`;

      // Optional: Add an emoji indicator based on weather type
      const emoji = document.createElement("p");
      emoji.style.fontSize = "2rem";

      const icon = data.days[0].icon;
      const iconMap = {
        "clear-day": "☀️",
        "partly-cloudy-day": "⛅",
        "cloudy": "☁️",
        "rain": "🌧️",
        "snow": "❄️",
        "fog": "🌫️",
        "wind": "💨"
      };
      emoji.textContent = iconMap[icon] || "🌍"; // Default if unknown

      card.append(emoji, location, min, current, max);
      div.appendChild(card);
    })
    .catch(error => {
      loading.style.display = "none";
      console.error("Weather fetch failed:", error);

      errorText.textContent = error.message;
      errorMessage.style.display = "block";

      // Trigger shake animation
      errorMessage.classList.remove("shake");
      void errorMessage.offsetWidth; // Reflow trick to retrigger animation
      errorMessage.classList.add("shake");
    });
    }

searchBtn.addEventListener("click", () => {
  const query = input.value.trim();
  fetchWeather(query || "johannesburg"); // Use default 'johannesburg' if input is empty
});