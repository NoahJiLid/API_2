# Weather App

Dette er en enkel webapplikasjon som henter værdata fra OpenWeather API og viser det på skjermen.

## Funksjoner

- Søke etter vær ved å skrive inn et bynavn  
- Trykke Enter for å starte søket  
- Viser temperatur, værbeskrivelse og sted  
- Bakgrunnsbildet dekker hele skjermen  

## Teknologi

Prosjektet er laget med:

- HTML  
- CSS  
- JavaScript (fetch API)

## API-nøkkel

For at appen skal fungere trenger du en API-nøkkel fra OpenWeather.

1. Gå til https://openweathermap.org/  
2. Opprett en bruker  
3. Hent API-nøkkelen din  

## Oppsett

1. Last ned eller klon prosjektet  
2. Åpne script.js  
3. Finn linjen med API-nøkkel:

const API_KEY = "DIN_API_KEY_HER";

4. Bytt den ut med din egen nøkkel:

const API_KEY = "din_egen_nøkkel";

## Bruk

1. Åpne index.html i nettleseren  
2. Skriv inn en by (for eksempel Oslo)  
3. Trykk Enter  
4. Været vises på skjermen  

## Struktur

/weather-app  
│── index.html  
│── style.css  
│── script.js  
│── README.md  

## Eksempel på API-kall

https://api.openweathermap.org/data/2.5/weather?q=Oslo&units=metric&appid=DIN_API_KEY

## Kommentar

Hvis appen ikke fungerer som forventet, sjekk konsollen i nettleseren (F12) for feilmeldinger. Det er ofte der problemet vises.