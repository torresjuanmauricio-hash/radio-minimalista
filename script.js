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
    } catch (e) { 
        console.error("Error países:", e); 
    }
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
    } catch (e) { 
        console.error("Error idiomas:", e); 
    }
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
    if (!stations || !Array.isArray(stations)) {
        container.innerHTML = "<p>Error al cargar estaciones.</p>";
        return;
    }
    currentStationList = stations;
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
    if (!station || !station.url_resolved) {
        console.error("Estación inválida");
        return;
    }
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

// VERIFICACIÓN DE ELEMENTOS ANTES DE AGREGAR EVENT LISTENERS
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

if (prevBtn) {
    prevBtn.addEventListener("click", playPrevious);
} else {
    console.warn("Botón prevBtn no encontrado en el DOM");
}

if (nextBtn) {
    nextBtn.addEventListener("click", playNext);
} else {
    console.warn("Botón nextBtn no encontrado en el DOM");
}

// Eventos de audio para iOS
audioPlayer.addEventListener("stalled", () => { 
    console.log("Audio stalled"); 
    scheduleReconnect(); 
});

audioPlayer.addEventListener("waiting", () => { 
    console.log("Audio waiting"); 
    scheduleReconnect(); 
});

audioPlayer.addEventListener("error", (e) => { 
    console.error("Audio error:", e); 
    showReconnectButton(); 
});

audioPlayer.addEventListener("pause", () => {
    if (currentStation && !audioPlayer.ended && !audioPlayer.paused) {
        scheduleReconnect();
    }
});

function scheduleReconnect() {
    if (isReconnecting || !currentStation) return;
    if (reconnectTimeout) clearTimeout(reconnectTimeout);
    reconnectTimeout = setTimeout(() => { 
        reconnectAudio(); 
    }, 3000);
}

function reconnectAudio() {
    if (!currentStation) return;
    isReconnecting = true;
    console.log("Intentando reconectar...");
    const currentSrc = audioPlayer.src;
    audioPlayer.src = "";
    audioPlayer.src = currentSrc;
    audioPlayer.play().then(() => {
        console.log("Reconexión exitosa");
        reconnectBtn.classList.add("hidden");
        isReconnecting = false;
    }).catch(error => {
        console.error("Error en reconexión:", error);
        showReconnectButton();
        isReconnecting = false;
    });
}

function showReconnectButton() {
    reconnectBtn.classList.remove("hidden");
}

reconnectBtn.addEventListener("click", () => { 
    reconnectAudio(); 
});

// ====== FAVORITOS ======
function getFavorites() {
    try { 
        return JSON.parse(localStorage.getItem(FAV_KEY)) || []; 
    } catch { 
        return []; 
    }
}

function saveFavorites(favs) {
    localStorage.setItem(FAV_KEY, JSON.stringify(favs));
}

function toggleFavorite(station) {
    const favs = getFavorites();
    const idx = favs.findIndex(f => f.url_resolved === station.url_resolved);
    if (idx >= 0) {
        favs.splice(idx, 1);
    } else {
        favs.push({
            name: station.name,
            country: station.country,
            language: station.language,
            tags: station.tags,
            url_resolved: station.url_resolved
        });
    }
    saveFavorites(favs);
    if (currentStation && currentStation.url_resolved === station.url_resolved) {
        updateFavButton();
    }
}

function updateFavButton() {
    if (!currentStation) return;
    const isFav = getFavorites().some(f => f.url_resolved === currentStation.url_resolved);
    favBtn.classList.remove("hidden");
    favBtn.textContent = isFav ? "⭐ En favoritos" : "☆ Añadir a favoritos";
    favBtn.classList.toggle("is-fav", isFav);
}

function renderFavorites() {
    const favs = getFavorites();
    currentStationList = favs;
    if (favs.length === 0) {
        favoritesContainer.innerHTML = "<p>Aún no tienes emisoras favoritas.</p>";
        return;
    }
    favoritesContainer.innerHTML = "";
    favs.forEach(station => {
        const card = document.createElement("div");
        card.className = "station-card";
        card.innerHTML = `
            <button class="fav-toggle" title="Eliminar">⭐</button>
            <h3>${sanitize(station.name)}</h3>
            <p>${sanitize(station.country)} | ${sanitize(station.language)} | ${sanitize(station.tags)}</p>
        `;
        card.querySelector(".fav-toggle").addEventListener("click", (e) => {
            e.stopPropagation();
            toggleFavorite(station);
            renderFavorites();
        });
        card.addEventListener("click", () => playStation(station));
        favoritesContainer.appendChild(card);
    });
}

// ====== PESTAÑAS ======
tabs.forEach(tab => {
    tab.addEventListener("click", () => switchTab(tab.dataset.tab));
});

function switchTab(name) {
    tabs.forEach(t => t.classList.toggle("active", t.dataset.tab === name));
    resultsContainer.classList.toggle("hidden", name !== "results");
    favoritesContainer.classList.toggle("hidden", name !== "favorites");
    if (name === "favorites") renderFavorites();
}

// ====== PWA / INSTALACIÓN ======
window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBtn.classList.remove("hidden");
});

installBtn.addEventListener("click", async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installBtn.classList.add("hidden");
});

window.addEventListener("appinstalled", () => {
    installBtn.classList.add("hidden");
    iosInstallBtn.classList.add("hidden");
});

const iosModal = document.getElementById("iosModal");
const closeModal = document.getElementById("closeModal");

const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
const isStandalone = window.matchMedia("(display-mode: standalone)").matches;

if (isIOS && !isStandalone) {
    iosInstallBtn.classList.remove("hidden");
    iosInstallBtn.addEventListener("click", () => { 
        iosModal.classList.remove("hidden"); 
    });
}

if (closeModal) {
    closeModal.addEventListener("click", () => { 
        iosModal.classList.add("hidden"); 
    });
}

if (iosModal) {
    iosModal.addEventListener("click", (e) => {
        if (e.target === iosModal) { 
            iosModal.classList.add("hidden"); 
        }
    });
}

// ====== SERVICE WORKER ======
if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(e => console.error("SW error:", e));
}

// ====== INICIALIZACIÓN ======
loadCountries();
loadLanguages();
searchForm.addEventListener("submit", searchStations);
favBtn.addEventListener("click", () => { 
    if (currentStation) toggleFavorite(currentStation); 
    updateFavButton(); 
});