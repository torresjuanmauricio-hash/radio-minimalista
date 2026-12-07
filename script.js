const API_BASE = "https://de1.api.radio-browser.info/json";
const FAV_KEY = "radioFavoritos";

const countrySelect = document.getElementById("country");
const languageSelect = document.getElementById("language");
const themeSelect = document.getElementById("theme");
const keywordInput = document.getElementById("keyword");
const searchForm = document.getElementById("searchForm");
const resultsContainer = document.getElementById("results");
const favoritesContainer = document.getElementById("favorites");
const audioPlayer = document.getElementById("audioPlayer");
const playerContainer = document.getElementById("player-container");
const currentStationText = document.getElementById("current-station");
const favBtn = document.getElementById("favBtn");
const reconnectBtn = document.getElementById("reconnectBtn");
const installBtn = document.getElementById("installBtn");
const iosInstallBtn = document.getElementById("iosInstallBtn");
const tabs = document.querySelectorAll(".tab");

let currentStation = null;
let deferredPrompt = null;
let reconnectTimeout = null;
let isReconnecting = false;

// Estado para la navegación entre emisoras
let currentStationList = [];
let currentStationIndex = -1;

// ====== SEGURIDAD: SANITIZAR TEXTO ======
function sanitize(text) {
    if (!text) return "—";
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

// ====== SEGURIDAD: VALIDAR URL ======
function isSecureUrl(url) {
    try {
        const parsed = new URL(url);
        return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
        return false;
    }
}

// ====== CARGA DE LISTAS COMPLETAS ======
async function loadCountries() {
    try {
        const res = await fetch(`${API_BASE}/countries?order=name&reverse=false&hidebroken=true&limit=1000`);
        const data = await res.json();
        data.forEach(c => {
            if (!c.name) return;
            const opt = document.createElement("option");
            opt.value = c.name;
            opt.textContent = `${c.name} (${c.stationcount})`;
            countrySelect.appendChild(opt);
        });
    } catch (e) { console.error("Error países:", e); }
}

async function loadLanguages() {
    try {
        const res = await fetch(`${API_BASE}/languages?order=name&reverse=false&hidebroken=true&limit=1000`);
        const data = await res.json();
        data.forEach(l => {
            if (!l.name) return;
            const opt = document.createElement("option");
            opt.value = l.name;
            opt.textContent = `${l.name} (${l.stationcount})`;
            languageSelect.appendChild(opt);
        });
    } catch (e) { console.error("Error idiomas:", e); }
}

// ====== BÚSQUEDA FLEXIBLE ======
async function searchStations(event) {
    event.preventDefault();
    resultsContainer.innerHTML = "<p>Buscando...</p>";
    switchTab("results");

    const params = new URLSearchParams();
    const country = countrySelect.value;
    const language = languageSelect.value;
    const theme = themeSelect.value;
    const keyword = keywordInput.value.trim();

    if (country) params.append("country", country);
    if (language) params.append("language", language);
    if (theme) params.append("tag", theme);
    if (keyword) params.append("name", keyword);

    params.append("limit", "50");
    params.append("order", "clickcount");
    params.append("reverse", "true");
    params.append("hidebroken", "true");

    try {
        const res = await fetch(`${API_BASE}/stations/search?${params.toString()}`);
        const stations = await res.json();
        renderStations(stations, resultsContainer);
    } catch (e) {
        resultsContainer.innerHTML = "<p>Error al buscar estaciones.</p>";
    }
}

function renderStations(stations, container) {
    currentStationList = stations; // Actualiza la lista activa para la navegación
    container.innerHTML = "";
    if (stations.length === 0) {
        container.innerHTML = "<p>No se encontraron estaciones.</p>";
        return;
    }
    const favs = getFavorites();
    stations.forEach(station => {
        const isFav = favs.some(f => f.url_resolved === station.url_resolved);
        const card = document.createElement("div");
        card.className = "station-card";
        card.innerHTML = `
            <button class="fav-toggle" title="Favorito">${isFav ? "⭐" : "☆"}</button>
            <h3>${sanitize(station.name)}</h3>
            <p>${sanitize(station.country)} | ${sanitize(station.language)} | ${sanitize(station.tags)}</p>
        `;
        card.querySelector(".fav-toggle").addEventListener("click", (e) => {
            e.stopPropagation();
            toggleFavorite(station);
            renderStations(stations, container);
            renderFavorites();
        });
        card.addEventListener("click", () => playStation(station));
        container.appendChild(card);
    });
}

// ====== REPRODUCTOR Y NAVEGACIÓN ======
function playStation(station) {
    if (!isSecureUrl(station.url_resolved)) {
        alert("Esta emisora usa un protocolo inseguro y no se puede reproducir.");
        return;
    }
    currentStation = station;
    currentStationIndex = currentStationList.findIndex(s => s.url_resolved === station.url_resolved);
    
    currentStationText.textContent = `Reproduciendo: ${sanitize(station.name)}`;
    audioPlayer.src = station.url_resolved;
    playerContainer.classList.remove("hidden");
    reconnectBtn.classList.add("hidden");
    updateFavButton();
    
    if (reconnectTimeout) {
        clearTimeout(reconnectTimeout);
        reconnectTimeout = null;
    }
    
    audioPlayer.play().catch(error => {
        console.error("Error al reproducir:", error);
        showReconnectButton();
    });
}

function playNext() {
    if (currentStationList.length === 0) return;
    currentStationIndex = (currentStationIndex + 1) % currentStationList.length;
    playStation(currentStationList[currentStationIndex]);
}

function playPrevious() {
    if (currentStationList.length === 0) return;
    currentStationIndex = (currentStationIndex - 1 + currentStationList.length) % currentStationList.length;
    playStation(currentStationList[currentStationIndex]);
}

document.getElementById("nextBtn").addEventListener("click", playNext);
document.getElementById("prevBtn").addEventListener("click", playPrevious);

// Eventos de audio para iOS
audioPlayer.addEventListener("stalled", () => { console.log("Audio stalled"); scheduleReconnect(); });
audioPlayer.addEventListener("waiting", () => { console.log("Audio waiting"); scheduleReconnect(); });
audioPlayer.addEventListener("error", (e) => { console.error("Audio error:", e); showReconnectButton(); });
audioPlayer.addEventListener("pause", () => {
    if (currentStation && !audioPlayer.ended && !