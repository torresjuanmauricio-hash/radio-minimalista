const API_BASE = "https://de1.api.radio-browser.info/json";

const countrySelect = document.getElementById("country");
const languageSelect = document.getElementById("language");
const searchForm = document.getElementById("searchForm");
const resultsContainer = document.getElementById("results");
const audioPlayer = document.getElementById("audioPlayer");
const playerContainer = document.getElementById("player-container");
const currentStationText = document.getElementById("current-station");

async function fetchOptions(endpoint, selectElement) {
    try {
        const response = await fetch(`${API_BASE}/${endpoint}`);
        const data = await response.json();
        data.sort((a, b) => a.name.localeCompare(b.name));
        data.slice(0, 100).forEach(item => {
            const option = document.createElement("option");
            option.value = item.name;
            option.textContent = item.name;
            selectElement.appendChild(option);
        });
    } catch (error) {
        console.error("Error al cargar opciones:", error);
    }
}

async function searchStations(event) {
    event.preventDefault();
    resultsContainer.innerHTML = "<p>Buscando...</p>";
    
    const country = countrySelect.value;
    const language = languageSelect.value;
    const theme = document.getElementById("theme").value;

    const url = `${API_BASE}/stations/search?country=${encodeURIComponent(country)}&language=${encodeURIComponent(language)}&tag=${encodeURIComponent(theme)}&limit=20&order=clickcount&reverse=true`;

    try {
        const response = await fetch(url);
        const stations = await response.json();
        renderStations(stations);
    } catch (error) {
        resultsContainer.innerHTML = "<p>Error al buscar estaciones.</p>";
    }
}

function renderStations(stations) {
    resultsContainer.innerHTML = "";
    if (stations.length === 0) {
        resultsContainer.innerHTML = "<p>No se encontraron estaciones.</p>";
        return;
    }

    stations.forEach(station => {
        const card = document.createElement("div");
        card.className = "station-card";
        card.innerHTML = `
            <h3>${station.name}</h3>
            <p>${station.country} | ${station.language} | ${station.tags}</p>
        `;
        card.addEventListener("click", () => playStation(station));
        resultsContainer.appendChild(card);
    });
}

function playStation(station) {
    currentStationText.textContent = `Reproduciendo: ${station.name}`;
    audioPlayer.src = station.url_resolved;
    playerContainer.classList.remove("hidden");
    audioPlayer.play().catch(error => {
        console.error("Error al reproducir:", error);
        alert("No se puede reproducir esta estación.");
    });
}

fetchOptions("countries", countrySelect);
fetchOptions("languages", languageSelect);
searchForm.addEventListener("submit", searchStations);
