async function getWeather() {
    const city = document.getElementById("city").value;
    const apiKey = "2097b51cc90440b3bf062052250212";

    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        document.getElementById("weatherResult").innerHTML = `
        <h3>${data.location.name}</h3>
        <p>Temperature: ${data.current.temp_c}°C</p>
        <p>Humidity: ${data.current.humidity}%</p>
        <p>Condition: ${data.current.condition.text}</p>
      `;
    } catch (error) {
        document.getElementById("weatherResult").innerHTML = "Error fetching weather!";
    }
}
