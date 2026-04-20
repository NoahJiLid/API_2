const apiKey = "f2a75704d99ca2ca9da4516d1f453456";

document.getElementById("cityInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});

async function getWeather() {
    const city = document.getElementById("cityInput").value;

    if (!city) {
        document.getElementById("output").innerHTML = "Skriv inn en by";
        return;
    }

    const url2 = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&lang=no&appid=${apiKey}`;

    try {
        const res = await fetch(url2);
        const meta = await res.json();

        console.log(meta);

        if (meta.cod !== 200) {
            document.getElementById("output").innerHTML = "Fant ikke byen.";
            return;
        }

        const icon = meta.weather[0].icon;
        const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

        document.getElementById("output").innerHTML = `
            <h2>${meta.name}</h2>
            <img src="${iconUrl}" alt="værikon">
            <p>${meta.weather[0].description}</p>
            <p>Temperatur: ${meta.main.temp}°C</p>
            <p>Min: ${meta.main.temp_min}°C</p>
            <p>Max: ${meta.main.temp_max}°C</p>
        `;

    } catch (error) {
        document.getElementById("output").innerHTML = "Noe gikk galt.";
    }
}