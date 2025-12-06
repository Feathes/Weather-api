let search = document.querySelector(".search-input");
let searchButton = document.querySelector(".search-button");
myname = document.createElement("div");

searchButton.addEventListener("click", () => {
  document.querySelector(".loading").style.display="block"

  fetch(`https://wttr.in/${search.value}?format=j1`)
    .then((res) => res.json())
    .then((data) => {
        document.querySelector(".loading").style.display="none"
      const temp = data.current_condition[0].temp_C;
      const feels = data.current_condition[0].FeelsLikeC;
      const desc = data.current_condition[0].weatherDesc[0].value;
      const humidity = data.current_condition[0].humidity;
      const country = data.nearest_area[0].country[0].value;
      const windspeed = data.current_condition[0].windspeedKmph;
      const Pressure = data.current_condition[0].pressure;


      if(document.querySelector(".weather").innerHTML==""){
             document.querySelector(".weather").innerHTML="Loading..."
      }

     

      // only taking the date
      const date = new Date();

      const days = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ];

      const dayName = days[date.getDay()];
      const day = date.getDate();
      const month = date.getMonth() + 1; // 0 se start hota hai
      const year = date.getFullYear();

      const finalDate = `${dayName} ${day} ${month} ${year}`;

      console.log(finalDate);
      // datee end
      let icon = "";
      if (desc == "Sunny" || desc=="Clear") {
        icon = "☀️";
      } else if (desc == "Partly Cloudy") {
        icon = "🌤️";
      } else if (desc == "Overcast" || desc == "Cloudy" || desc=="Smoke") {
        icon = "☁️";
      } else if (desc == "Mist" || desc == "Fog" || desc=="Haze") {
        icon = "🌫️";
      } else if (desc == "Light Rain" || desc == "Drizzle") {
        icon = "🌧️";
      } else if (desc == "Heavy Rain" || desc == "Moderate Rain") {
        icon = "☔";
      } else if (desc == "Thunderstrom") {
        icon = "⛈️";
      } else if (desc== "Snow" || desc== "Slit") {
        icon = "❄️";
      }
      else if (desc == "Strong Wind" || desc== "Gale") {
        icon = "💨";
      }
      else if(desc=="Showers"){
        icon="🌦️"
      }
       else {
        icon = "⚠️";
      }

      document.querySelector(".weather").innerHTML = `
                <div class="weather-card">
    <div class="location-date">
        <h2 style="text-transform: capitalize;">${search.value}, ${country}</h2>
        <p class="date">${finalDate}</p>
    </div>

    <div class="temp-display">
        <span class="weather-icon">${icon}</span>
        <span class="temperature">${temp}°</span>
    </div>

    <p class="description">${desc}</p>
    
    <div class="details-grid">
        <div class="detail-item">
            <p class="label">Humidity</p>
            <p class="value">${humidity}%</p>
        </div>
        <div class="detail-item">
            <p class="label">Wind Speed</p>
            <p class="value">${windspeed} km/h</p>
        </div>
        <div class="detail-item">
            <p class="label">Pressure</p>
            <p class="value">${Pressure} hPa</p>
        </div>
        <div class="detail-item">
            <p class="label">Sunrise</p>
            <p class="value">07:45 AM</p>
        </div>
    </div>
    </div>
`;
    });
});
