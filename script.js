async function getWeather() {
    const city = document.getElementById("city").value;

    const geo = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
    const geoData = await geo.json();

    if (!geoData.results) {
        alert("City not found");
        return;
    }

    const { latitude, longitude, name } = geoData.results[0];

    const weather = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );

    const data = await weather.json();
    const current = data.current_weather;

    document.getElementById("cityName").innerText = name;
    document.getElementById("temp").innerText = Math.round(current.temperature) + "°";
    document.getElementById("wind").innerText = current.windspeed + " km/h";

    document.getElementById("condition").innerText = "Weather Code: " + current.weathercode;
}