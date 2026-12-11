"use strict";

const API_BASE = "https://de1.api.radio-browser.info/json";
const FAV_KEY = "radioFavoritos";
const LANG_KEY = "radioMinimalistaIdioma";
const SUPPORTED_LANGS = ["es", "en", "it", "de", "pt"];

const I18N = {
    es: {
        uiLanguage: "Idioma", install: "Instalar app", iosInstall: "Añadir a inicio",
        searchLabel: "Buscar por nombre", searchPlaceholder: "Buscar por nombre...",
        countryLabel: "País", stationLanguageLabel: "Idioma de la emisora", themeLabel: "Temática",
        allCountries: "Todos los países", allLanguages: "Todos los idiomas", allThemes: "Todas las temáticas",
        themeNews: "Noticias", themeMusic: "Música", themeTalk: "Charla", themeSports: "Deportes",
        themeCulture: "Cultura", themePodcast: "Podcast", themeEducation: "Educación",
        themeComedy: "Comedia", themeReligion: "Religión",
        search: "Buscar", results: "Resultados", favorites: "Favoritos",
        searching: "Buscando...", searchError: "Error al buscar emisoras.",
        loadError: "Error al cargar emisoras.", noStations: "No se encontraron emisoras.",
        noFavorites: "Aún no tienes emisoras favoritas.",
        selectedStation: "Emisora seleccionada", previous: "Emisora anterior", next: "Emisora siguiente",
        reconnect: "Reconectar", addFavorite: "Añadir a favoritos", inFavorites: "En favoritos",
        favorite: "Favorito", removeFavorite: "Quitar de favoritos", playStation: "Reproducir", pauseStation: "Pausar", volume: "Volumen",
        playing: "Reproduciendo", paused: "Pausado", stopped: "Detenido", loading: "Cargando...",
        resumeTap: "Toca Reconectar para seguir escuchando.",
        waitingOtherAudio: "En espera: otro audio está sonando. Volveré al regresar a la app.",
        playError: "No se pudo reproducir esta emisora. Prueba reconectar u otra emisora.",
        insecure: "Esta emisora usa un protocolo inseguro y no se puede reproducir.",
        iosTitle: "Añadir a pantalla de inicio",
        iosStep1: "Pulsa el botón Compartir en la barra inferior de Safari.",
        iosStep2: "Desplázate hacia abajo y pulsa «Añadir a pantalla de inicio».",
        iosStep3: "Pulsa «Añadir» en la esquina superior derecha.",
        understood: "Entendido"
    },
    en: {
        uiLanguage: "Language", install: "Install app", iosInstall: "Add to Home Screen",
        searchLabel: "Search by name", searchPlaceholder: "Search by name...",
        countryLabel: "Country", stationLanguageLabel: "Station language", themeLabel: "Topic",
        allCountries: "All countries", allLanguages: "All languages", allThemes: "All topics",
        themeNews: "News", themeMusic: "Music", themeTalk: "Talk", themeSports: "Sports",
        themeCulture: "Culture", themePodcast: "Podcast", themeEducation: "Education",
        themeComedy: "Comedy", themeReligion: "Religion",
        search: "Search", results: "Results", favorites: "Favorites",
        searching: "Searching...", searchError: "Error searching for stations.",
        loadError: "Error loading stations.", noStations: "No stations found.",
        noFavorites: "You have no favorite stations yet.",
        selectedStation: "Selected station", previous: "Previous station", next: "Next station",
        reconnect: "Reconnect", addFavorite: "Add to favorites", inFavorites: "In favorites",
        favorite: "Favorite", removeFavorite: "Remove from favorites", playStation: "Play", pauseStation: "Pause", volume: "Volume",
        playing: "Playing", paused: "Paused", stopped: "Stopped", loading: "Loading...",
        resumeTap: "Tap Reconnect to keep listening.",
        waitingOtherAudio: "Waiting: other audio is playing. I will resume when you return.",
        playError: "This station could not be played. Try reconnecting or another station.",
        insecure: "This station uses an insecure protocol and cannot be played.",
        iosTitle: "Add to Home Screen",
        iosStep1: "Tap the Share button in Safari's bottom bar.",
        iosStep2: "Scroll down and tap “Add to Home Screen”.",
        iosStep3: "Tap “Add” in the top-right corner.",
        understood: "Got it"
    },
    it: {
        uiLanguage: "Lingua", install: "Installa app", iosInstall: "Aggiungi a Home",
        searchLabel: "Cerca per nome", searchPlaceholder: "Cerca per nome...",
        countryLabel: "Paese", stationLanguageLabel: "Lingua della stazione", themeLabel: "Tema",
        allCountries: "Tutti i paesi", allLanguages: "Tutte le lingue", allThemes: "Tutti i temi",
        themeNews: "Notizie", themeMusic: "Musica", themeTalk: "Talk", themeSports: "Sport",
        themeCulture: "Cultura", themePodcast: "Podcast", themeEducation: "Istruzione",
        themeComedy: "Commedia", themeReligion: "Religione",
        search: "Cerca", results: "Risultati", favorites: "Preferiti",
        searching: "Ricerca in corso...", searchError: "Errore nella ricerca delle stazioni.",
        loadError: "Errore nel caricamento delle stazioni.", noStations: "Nessuna stazione trovata.",
        noFavorites: "Non hai ancora stazioni preferite.",
        selectedStation: "Stazione selezionata", previous: "Stazione precedente", next: "Stazione successiva",
        reconnect: "Riconnetti", addFavorite: "Aggiungi ai preferiti", inFavorites: "Nei preferiti",
        favorite: "Preferito", removeFavorite: "Rimuovi dai preferiti", playStation: "Riproduci", pauseStation: "Pausa", volume: "Volume",
        playing: "In riproduzione", paused: "In pausa", stopped: "Fermato", loading: "Caricamento...",
        resumeTap: "Tocca Riconnetti per continuare ad ascoltare.",
        waitingOtherAudio: "In attesa: un altro audio è in riproduzione. Riprenderò al tuo ritorno.",
        playError: "Impossibile riprodurre questa stazione. Prova a riconnetterti o un'altra stazione.",
        insecure: "Questa stazione usa un protocollo non sicuro e non può essere riprodotta.",
        iosTitle: "Aggiungi alla schermata Home",
        iosStep1: "Tocca il pulsante Condividi nella barra inferiore di Safari.",
        iosStep2: "Scorri verso il basso e tocca «Aggiungi alla schermata Home».",
        iosStep3: "Tocca «Aggiungi» nell'angolo in alto a destra.",
        understood: "Capito"
    },
    de: {
        uiLanguage: "Sprache", install: "App installieren", iosInstall: "Zum Home-Bildschirm",
        searchLabel: "Nach Name suchen", searchPlaceholder: "Nach Name suchen...",
        countryLabel: "Land", stationLanguageLabel: "Sendersprache", themeLabel: "Thema",
        allCountries: "Alle Länder", allLanguages: "Alle Sprachen", allThemes: "Alle Themen",
        themeNews: "Nachrichten", themeMusic: "Musik", themeTalk: "Talk", themeSports: "Sport",
        themeCulture: "Kultur", themePodcast: "Podcast", themeEducation: "Bildung",
        themeComedy: "Comedy", themeReligion: "Religion",
        search: "Suchen", results: "Ergebnisse", favorites: "Favoriten",
        searching: "Suche läuft...", searchError: "Fehler bei der Sendersuche.",
        loadError: "Fehler beim Laden der Sender.", noStations: "Keine Sender gefunden.",
        noFavorites: "Du hast noch keine Lieblingssender.",
        selectedStation: "Ausgewählter Sender", previous: "Vorheriger Sender", next: "Nächster Sender",
        reconnect: "Erneut verbinden", addFavorite: "Zu Favoriten hinzufügen", inFavorites: "In Favoriten",
        favorite: "Favorit", removeFavorite: "Aus Favoriten entfernen", playStation: "Abspielen", pauseStation: "Pausieren", volume: "Lautstärke",
        playing: "Wiedergabe läuft", paused: "Pausiert", stopped: "Gestoppt", loading: "Wird geladen...",
        resumeTap: "Tippe auf Erneut verbinden, um weiterzuhören.",
        waitingOtherAudio: "Warten: Anderes Audio läuft. Ich spiele weiter, wenn du zurückkommst.",
        playError: "Dieser Sender konnte nicht abgespielt werden. Verbinde dich erneut oder wähle einen anderen Sender.",
        insecure: "Dieser Sender nutzt ein unsicheres Protokoll und kann nicht abgespielt werden.",
        iosTitle: "Zum Home-Bildschirm hinzufügen",
        iosStep1: "Tippe auf die Teilen-Schaltfläche in der unteren Safari-Leiste.",
        iosStep2: "Scrolle nach unten und tippe auf „Zum Home-Bildschirm“.",
        iosStep3: "Tippe oben rechts auf „Hinzufügen“.",
        understood: "Verstanden"
    },
    pt: {
        uiLanguage: "Idioma", install: "Instalar app", iosInstall: "Adicionar ao início",
        searchLabel: "Buscar por nome", searchPlaceholder: "Buscar por nome...",
        countryLabel: "País", stationLanguageLabel: "Idioma da emissora", themeLabel: "Tema",
        allCountries: "Todos os países", allLanguages: "Todos os idiomas", allThemes: "Todos os temas",
        themeNews: "Notícias", themeMusic: "Música", themeTalk: "Conversa", themeSports: "Esportes",
        themeCulture: "Cultura", themePodcast: "Podcast", themeEducation: "Educação",
        themeComedy: "Comédia", themeReligion: "Religião",
        search: "Buscar", results: "Resultados", favorites: "Favoritos",
        searching: "Buscando...", searchError: "Erro ao buscar emissoras.",
        loadError: "Erro ao carregar emissoras.", noStations: "Nenhuma emissora encontrada.",
        noFavorites: "Você ainda não tem emissoras favoritas.",
        selectedStation: "Emissora selecionada", previous: "Emissora anterior", next: "Próxima emissora",
        reconnect: "Reconectar", addFavorite: "Adicionar aos favoritos", inFavorites: "Nos favoritos",
        favorite: "Favorito", removeFavorite: "Remover dos favoritos", playStation: "Reproduzir", pauseStation: "Pausar", volume: "Volume",
        playing: "Reproduzindo", paused: "Pausado", stopped: "Parado", loading: "Carregando...",
        resumeTap: "Toque em Reconectar para continuar ouvindo.",
        waitingOtherAudio: "Aguardando: outro áudio está tocando. Retomarei quando você voltar.",
        playError: "Não foi possível reproduzir esta emissora. Tente reconectar ou outra emissora.",
        insecure: "Esta emissora usa um protocolo inseguro e não pode ser reproduzida.",
        iosTitle: "Adicionar à tela de início",
        iosStep1: "Toque no botão Compartilhar na barra inferior do Safari.",
        iosStep2: "Role para baixo e toque em «Adicionar à tela de início».",
        iosStep3: "Toque em «Adicionar» no canto superior direito.",
        understood: "Entendi"
    }
};

const $ = (id) => document.getElementById(id);
const countrySelect = $("country");
const languageSelect = $("language");
const themeSelect = $("theme");
const keywordInput = $("keyword");
const searchForm = $("searchForm");
const resultsContainer = $("results");
const favoritesContainer = $("favorites");
const audioPlayer = $("audioPlayer");
const playerContainer = $("player-container");
const currentStationText = $("current-station");
const playerStatus = $("player-status");
const favBtn = $("favBtn");
const reconnectBtn = $("reconnectBtn");
const installBtn = $("installBtn");
const iosInstallBtn = $("iosInstallBtn");
const uiLanguageSelect = $("uiLanguage");
const prevBtn = $("prevBtn");
const playPauseBtn = $("playPauseBtn");
const volumeControl = $("volumeControl");
const nextBtn = $("nextBtn");
const appVersion = $("appVersion");
const tabs = document.querySelectorAll(".tab");

let uiLang = "es";
let currentStation = null;
let deferredPrompt = null;
let reconnectTimeout = null;
let isReconnecting = false;
let userStopped = false;
// Intención de escucha: distingue pausa del usuario de interrupción del sistema
// (llamada, otro audio, foco de audio en Android, etc.).
let playbackIntent = "stopped"; // "playing" | "paused" | "stopped"
let interruptedAt = 0;
let resumeAttempts = 0;
let playbackGeneration = 0;
// Anti-pelea por el audio: si otra app (TikTok, YouTube, WhatsApp) vuelve a
// pausarnos justo después de reintentar, cedemos y esperamos en silencio
// hasta que el usuario vuelva a la app o pulse reproducir.
let lastPlayAttemptAt = 0;
let lastAutoResumeAt = 0;
let lastPlayingAt = 0;
let quickPauseCount = 0;
let systemPauseTimes = [];
let yieldingToOtherAudio = false;
let stablePlayingTimer = null;
// Iteración 3: distinguir "el usuario cambió de app" de "llamada con la
// pantalla bloqueada". Si el sistema nos pausa poco después de ocultarse
// la página, lo probable es que el usuario abrió WhatsApp/YouTube/TikTok
// y puso otro audio: cedemos sin reintentar. Si la página llevaba mucho
// oculta (bloqueo/fondo) y llega una pausa, puede ser una llamada:
// reintentamos una vez con cautela y cedemos si nos vuelven a pausar.
let hiddenSince = (typeof document !== "undefined" && document.hidden) ? Date.now() : 0;
let audioSessionWatchTimer = null;
// Iteración 4 (Android): Chrome puede NO pausar el <audio> cuando
// YouTube/WhatsApp pide el foco; es la otra app la que se pausa porque
// la radio retiene AUDIOFOCUS_GAIN. Sin evento "pause" no hay señal que
// esperar: al ocultarse la página cedemos nosotros (con una gracia
// corta por si el usuario vuelve enseguida). La única excepción es un
// play explícito en fondo (pantalla bloqueada/Bluetooth): eso es
// intención clara de seguir escuchando en segundo plano. En iOS no se
// aplica: allí audioSession ya resuelve y funciona bien.
const APP_VERSION = "v6";
const isAndroid = /Android/i.test(
    (typeof navigator !== "undefined" && navigator.userAgent) || "");
const ANDROID_HIDDEN_YIELD_MS = 1500;
const MANUAL_PAUSE_RELOAD_MS = 15000;
let backgroundExplicit = false;
let hiddenYieldTimer = null;
let pausedByUserAt = 0;
let internalPauseReason = null; // "yield" | "reload": pausa nuestra, no del sistema
let resumeInFlightGeneration = 0;
const APP_SWITCH_WINDOW_MS = 15000;
const QUICK_REPAUSE_WINDOW_MS = 10000;
const STABLE_PLAYING_MS = 20000;
const RESUME_DELAYS_MS = [1000, 2500, 5000, 10000, 20000];
let statusKey = "";
let countriesData = [];
let languagesData = [];
let lastResults = null;
let searchAbort = null;

// Cola explícita: anterior/siguiente sigue la lista abierta al elegir la emisora.
const queues = { results: [], favorites: [] };
let activeQueueName = "results";
let currentStationIndex = -1;

function t(key) {
    return (I18N[uiLang] && I18N[uiLang][key]) || I18N.es[key] || key;
}

function detectLanguage() {
    try {
        const saved = localStorage.getItem(LANG_KEY);
        if (SUPPORTED_LANGS.includes(saved)) return saved;
    } catch (e) { /* almacenamiento no disponible */ }
    const candidates = navigator.languages && navigator.languages.length
        ? navigator.languages
        : [navigator.language || "es"];
    for (const candidate of candidates) {
        const base = String(candidate).toLowerCase().split("-")[0];
        if (SUPPORTED_LANGS.includes(base)) return base;
    }
    return "en";
}

function displayName(type, code, fallback) {
    if (!code) return fallback || "";
    try {
        const names = new Intl.DisplayNames([uiLang], { type });
        return names.of(String(code).toUpperCase()) || fallback || code;
    } catch (e) {
        return fallback || code;
    }
}

function localizedCountry(station) {
    return displayName("region", station.countrycode, station.country || "");
}

function localizedStationLanguages(station) {
    if (!station.language) return "";
    return String(station.language).split(",").map((raw) => {
        const name = raw.trim();
        const match = languagesData.find((l) => l.name && l.name.toLowerCase() === name.toLowerCase());
        if (match && match.iso_639) {
            const localized = displayName("language", match.iso_639, name);
            return localized.charAt(0).toUpperCase() + localized.slice(1);
        }
        return name;
    }).filter(Boolean).join(", ");
}

function stationId(station) {
    return station.stationuuid || station.url_resolved || station.url || "";
}

function isSecureUrl(url) {
    try {
        const parsed = new URL(url);
        return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch (e) {
        return false;
    }
}

function setStatus(key) {
    statusKey = key;
    playerStatus.textContent = key ? t(key) : "";
}

function applyLanguage(lang, save) {
    uiLang = SUPPORTED_LANGS.includes(lang) ? lang : "en";
    document.documentElement.lang = uiLang;
    document.documentElement.dir = "ltr";
    document.title = "Radio Minimalista";
    uiLanguageSelect.value = uiLang;
    if (save) {
        try { localStorage.setItem(LANG_KEY, uiLang); } catch (e) { /* sin persistencia */ }
    }
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    prevBtn.setAttribute("aria-label", t("previous"));
    prevBtn.title = t("previous");
    nextBtn.setAttribute("aria-label", t("next"));
    nextBtn.title = t("next");
    volumeControl.setAttribute("aria-label", t("volume"));
    updatePlayPauseButton();
    renderCountryOptions();
    renderLanguageOptions();
    if (lastResults) renderStations(lastResults);
    renderFavorites();
    if (currentStation) {
        currentStationText.textContent = currentStation.name || t("selectedStation");
        updateFavButton();
        updateMediaSession();
    }
    if (statusKey) playerStatus.textContent = t(statusKey);
}

uiLanguageSelect.addEventListener("change", () => applyLanguage(uiLanguageSelect.value, true));

// ====== LISTAS DE PAÍSES E IDIOMAS ======
function renderCountryOptions() {
    const selected = countrySelect.value;
    countrySelect.innerHTML = "";
    const all = document.createElement("option");
    all.value = "";
    all.textContent = t("allCountries");
    countrySelect.appendChild(all);
    const sorted = [...countriesData].sort((a, b) =>
        displayName("region", a.iso_3166_1, a.name)
            .localeCompare(displayName("region", b.iso_3166_1, b.name), uiLang));
    sorted.forEach((c) => {
        const opt = document.createElement("option");
        opt.value = c.name;
        opt.textContent = `${displayName("region", c.iso_3166_1, c.name)} (${c.stationcount})`;
        countrySelect.appendChild(opt);
    });
    countrySelect.value = selected;
}

function renderLanguageOptions() {
    const selected = languageSelect.value;
    languageSelect.innerHTML = "";
    const all = document.createElement("option");
    all.value = "";
    all.textContent = t("allLanguages");
    languageSelect.appendChild(all);
    const sorted = [...languagesData].sort((a, b) =>
        displayName("language", a.iso_639, a.name)
            .localeCompare(displayName("language", b.iso_639, b.name), uiLang));
    sorted.forEach((l) => {
        const opt = document.createElement("option");
        opt.value = l.name;
        const label = displayName("language", l.iso_639, l.name);
        opt.textContent = `${label.charAt(0).toUpperCase() + label.slice(1)} (${l.stationcount})`;
        languageSelect.appendChild(opt);
    });
    languageSelect.value = selected;
}

async function loadCountries() {
    try {
        const res = await fetch(`${API_BASE}/countries?order=name&reverse=false&hidebroken=true&limit=1000`);
        const data = await res.json();
        countriesData = Array.isArray(data) ? data.filter((c) => c.name) : [];
        renderCountryOptions();
    } catch (e) { console.error("Countries error:", e); }
}

async function loadLanguages() {
    try {
        const res = await fetch(`${API_BASE}/languages?order=name&reverse=false&hidebroken=true&limit=1000`);
        const data = await res.json();
        languagesData = Array.isArray(data) ? data.filter((l) => l.name) : [];
        renderLanguageOptions();
        if (lastResults) renderStations(lastResults);
        renderFavorites();
    } catch (e) { console.error("Languages error:", e); }
}

// ====== BÚSQUEDA Y TARJETAS ======
async function searchStations(event) {
    event.preventDefault();
    resultsContainer.innerHTML = "";
    const loading = document.createElement("p");
    loading.textContent = t("searching");
    resultsContainer.appendChild(loading);
    switchTab("results");

    const params = new URLSearchParams();
    if (countrySelect.value) params.append("country", countrySelect.value);
    if (languageSelect.value) params.append("language", languageSelect.value);
    if (themeSelect.value) params.append("tag", themeSelect.value);
    if (keywordInput.value.trim()) params.append("name", keywordInput.value.trim());
    params.append("limit", "50");
    params.append("order", "clickcount");
    params.append("reverse", "true");
    params.append("hidebroken", "true");

    if (searchAbort) searchAbort.abort();
    searchAbort = "AbortController" in window ? new AbortController() : null;
    try {
        const res = await fetch(`${API_BASE}/stations/search?${params.toString()}`,
            searchAbort ? { signal: searchAbort.signal } : undefined);
        const stations = await res.json();
        lastResults = Array.isArray(stations) ? stations : null;
        renderStations(stations);
    } catch (e) {
        if (e && e.name === "AbortError") return;
        resultsContainer.innerHTML = "";
        const error = document.createElement("p");
        error.textContent = t("searchError");
        resultsContainer.appendChild(error);
    }
}

function stationCard(station, source) {
    const favs = getFavorites();
    const isFav = favs.some((f) => stationId(f) === stationId(station));
    const card = document.createElement("article");
    card.className = "station-card" +
        (currentStation && stationId(currentStation) === stationId(station) ? " playing" : "");

    const main = document.createElement("button");
    main.type = "button";
    main.className = "station-main";
    main.setAttribute("aria-label", `${t("playStation")}: ${station.name || ""}`);
    const name = document.createElement("span");
    name.className = "station-name";
    name.textContent = station.name || "—";
    const meta = document.createElement("span");
    meta.className = "station-meta";
    meta.textContent = [localizedCountry(station), localizedStationLanguages(station), station.tags]
        .filter(Boolean).join(" | ");
    main.append(name, meta);
    main.addEventListener("click", () => playStation(station, source));

    const favToggle = document.createElement("button");
    favToggle.type = "button";
    favToggle.className = "fav-toggle";
    favToggle.textContent = isFav ? "★" : "☆";
    favToggle.title = isFav ? t("removeFavorite") : t("addFavorite");
    favToggle.setAttribute("aria-label", `${favToggle.title}: ${station.name || ""}`);
    favToggle.setAttribute("aria-pressed", String(isFav));
    favToggle.addEventListener("click", () => {
        toggleFavorite(station);
        if (lastResults) renderStations(lastResults);
        renderFavorites();
    });

    card.append(main, favToggle);
    return card;
}

function renderStations(stations) {
    resultsContainer.innerHTML = "";
    if (!stations || !Array.isArray(stations)) {
        const error = document.createElement("p");
        error.textContent = t("loadError");
        resultsContainer.appendChild(error);
        return;
    }
    queues.results = stations;
    if (stations.length === 0) {
        const empty = document.createElement("p");
        empty.textContent = t("noStations");
        resultsContainer.appendChild(empty);
        return;
    }
    stations.forEach((station) => resultsContainer.appendChild(stationCard(station, "results")));
}

// ====== REPRODUCTOR, COLA Y MEDIA SESSION ======
function syncQueueIndex() {
    const queue = queues[activeQueueName] || [];
    currentStationIndex = currentStation
        ? queue.findIndex((s) => stationId(s) === stationId(currentStation))
        : -1;
}

function playStation(station, source) {
    if (!station || !station.url_resolved) return;
    if (!isSecureUrl(station.url_resolved)) {
        setStatus("insecure");
        playerContainer.classList.remove("hidden");
        return;
    }
    if (source && queues[source]) activeQueueName = source;
    currentStation = station;
    syncQueueIndex();
    userStopped = false;
    playbackIntent = "playing";
    interruptedAt = 0;
    pausedByUserAt = 0;
    if (!document.hidden) backgroundExplicit = false;
    clearHiddenYieldTimer();
    resumeAttempts = 0;
    quickPauseCount = 0;
    systemPauseTimes = [];
    lastAutoResumeAt = 0;
    yieldingToOtherAudio = false;
    playbackGeneration += 1;
    const generation = playbackGeneration;
    currentStationText.textContent = station.name || t("selectedStation");
    setStatus("loading");
    assertAudioSessionType();
    audioPlayer.src = station.url_resolved;
    playerContainer.classList.remove("hidden");
    reconnectBtn.classList.add("hidden");
    updatePlayPauseButton();
    updateFavButton();
    updateMediaSession();
    clearResumeTimer();
    audioPlayer.play().catch((error) => {
        if (generation !== playbackGeneration) return;
        console.error("Play error:", error);
        handlePlayFailure(error, generation);
    });
    if (lastResults) renderStations(lastResults);
    renderFavorites();
}

function stepStation(delta) {
    // Anterior/siguiente con la página oculta = gesto Bluetooth/bloqueo:
    // intención explícita de escuchar en fondo, no ceder al ocultarse.
    if (document.hidden) backgroundExplicit = true;
    const queue = queues[activeQueueName] || [];
    if (queue.length === 0) return;
    syncQueueIndex();
    const nextIndex = currentStationIndex < 0
        ? (delta > 0 ? 0 : queue.length - 1)
        : (currentStationIndex + delta + queue.length) % queue.length;
    playStation(queue[nextIndex], activeQueueName);
}

function playNext() { stepStation(1); }
function playPrevious() { stepStation(-1); }

prevBtn.addEventListener("click", playPrevious);
nextBtn.addEventListener("click", playNext);

function updateMediaSession() {
    if (!("mediaSession" in navigator) || !currentStation) return;
    const artwork = [];
    if (currentStation.favicon && isSecureUrl(currentStation.favicon)) {
        artwork.push({ src: currentStation.favicon, sizes: "512x512" });
    }
    artwork.push({
        src: new URL("icon-512.png", window.location.href).href,
        sizes: "512x512",
        type: "image/png"
    });
    try {
        navigator.mediaSession.metadata = new MediaMetadata({
            title: currentStation.name || "Radio Minimalista",
            artist: [localizedCountry(currentStation), localizedStationLanguages(currentStation)]
                .filter(Boolean).join(" · ") || "Radio Minimalista",
            album: "Radio Minimalista",
            artwork
        });
    } catch (e) { /* MediaMetadata no disponible */ }
}

function setupMediaSession() {
    if (!("mediaSession" in navigator)) return;
    const handlers = {
        play: () => playByUser({ backgroundExplicit: document.hidden }),
        pause: () => pauseByUser(),
        stop: () => {
            userStopped = true;
            playbackIntent = "stopped";
            interruptedAt = 0;
            pausedByUserAt = 0;
            backgroundExplicit = false;
            playbackGeneration += 1;
            clearResumeTimer();
            clearHiddenYieldTimer();
            audioPlayer.pause();
            audioPlayer.removeAttribute("src");
            audioPlayer.load();
            setStatus("stopped");
            updatePlayPauseButton();
            try { navigator.mediaSession.playbackState = "none"; } catch (e) { /* noop */ }
        },
        previoustrack: playPrevious,
        nexttrack: playNext
    };
    Object.entries(handlers).forEach(([action, handler]) => {
        try { navigator.mediaSession.setActionHandler(action, handler); }
        catch (e) { /* acción no soportada en este navegador */ }
    });
}

function setPlaybackState(state) {
    if (!("mediaSession" in navigator)) return;
    try { navigator.mediaSession.playbackState = state; } catch (e) { /* noop */ }
}

function clearResumeTimer() {
    if (reconnectTimeout) { clearTimeout(reconnectTimeout); reconnectTimeout = null; }
}

function clearHiddenYieldTimer() {
    if (hiddenYieldTimer) { clearTimeout(hiddenYieldTimer); hiddenYieldTimer = null; }
}

function scheduleAndroidHiddenYield() {
    // Solo Android: si la página se oculta sonando y nadie pidió seguir
    // en fondo, ceder tras una gracia corta. Así YouTube Shorts y los
    // estados de WhatsApp recuperan el foco sin que llegue (o no) un
    // evento "pause". Si el usuario vuelve antes, no pasa nada.
    if (!isAndroid || backgroundExplicit || hiddenYieldTimer) return;
    if (playbackIntent !== "playing" || userStopped || yieldingToOtherAudio) return;
    if (audioPlayer.paused) return; // el sistema ya pausó: manda esa lógica
    hiddenYieldTimer = setTimeout(() => {
        hiddenYieldTimer = null;
        if (!document.hidden || backgroundExplicit) return;
        if (playbackIntent !== "playing" || userStopped || yieldingToOtherAudio) return;
        if (audioPlayer.paused) return;
        yieldToOtherAudio(true);
    }, ANDROID_HIDDEN_YIELD_MS);
}

function manualPauseWasLong() {
    return pausedByUserAt > 0 && Date.now() - pausedByUserAt > MANUAL_PAUSE_RELOAD_MS;
}

function needsLiveReload() {
    // Tras una interrupción larga el buffer ya no es "en vivo": recargar.
    return interruptedAt > 0 && Date.now() - interruptedAt > 15000;
}

function updatePlayPauseButton() {
    // El botón muestra la acción disponible según la intención, no el
    // estado momentáneo del stream (cargando/interrumpido sigue "sonando").
    const showPause = playbackIntent === "playing";
    playPauseBtn.textContent = showPause ? "⏸" : "▶";
    playPauseBtn.setAttribute("aria-label", t(showPause ? "pauseStation" : "playStation"));
    playPauseBtn.title = t(showPause ? "pauseStation" : "playStation");
}

function pauseByUser() {
    // Toda pausa intencional pasa por aquí: botón de la página, pantalla
    // bloqueada y Bluetooth (Media Session). Cancela cualquier reintento.
    playbackIntent = "paused";
    interruptedAt = 0;
    pausedByUserAt = Date.now();
    backgroundExplicit = false;
    clearHiddenYieldTimer();
    resumeAttempts = 0;
    quickPauseCount = 0;
    systemPauseTimes = [];
    lastAutoResumeAt = 0;
    yieldingToOtherAudio = false;
    playbackGeneration += 1;
    clearResumeTimer();
    reconnectBtn.classList.add("hidden");
    audioPlayer.pause();
    setStatus("paused");
    setPlaybackState("paused");
    updatePlayPauseButton();
}

function playByUser(options) {
    if (!currentStation) return;
    const opts = options || {};
    userStopped = false;
    playbackIntent = "playing";
    // Play desde pantalla bloqueada/Bluetooth con la página oculta:
    // seguir en fondo es intención explícita; no ceder al ocultarse.
    backgroundExplicit = Boolean(opts.backgroundExplicit);
    clearHiddenYieldTimer();
    resumeAttempts = 0;
    quickPauseCount = 0;
    systemPauseTimes = [];
    lastAutoResumeAt = 0;
    yieldingToOtherAudio = false;
    playbackGeneration += 1;
    clearResumeTimer();
    reconnectBtn.classList.add("hidden");
    updatePlayPauseButton();
    // Pausa manual corta: reanudar suave, sin recargar ni seek (recargar
    // sonaba extraño en iPhone). Pausa larga: el buffer ya no es directo,
    // recargar limpiamente antes de sonar.
    attemptResume({
        reload: !audioPlayer.src || needsLiveReload() || manualPauseWasLong(),
        manual: true
    });
}

playPauseBtn.addEventListener("click", () => {
    if (playbackIntent === "playing") pauseByUser();
    else playByUser();
});
volumeControl.addEventListener("input", () => {
    audioPlayer.volume = Number(volumeControl.value);
});

function handlePlayFailure(error, generation) {
    if (generation !== playbackGeneration || playbackIntent !== "playing") return;
    isReconnecting = false;
    if (error && error.name === "AbortError") return; // nueva carga/cambio de emisora
    if (error && error.name === "NotAllowedError") {
        // iOS/Android pueden exigir un gesto tras ciertas interrupciones.
        playbackIntent = "paused";
        setStatus("resumeTap");
        setPlaybackState("paused");
        updatePlayPauseButton();
        showReconnectButton();
        return;
    }
    scheduleResume("play-error");
}

function audioSessionState() {
    // Mejora progresiva iOS/Safari: "interrupted" = el sistema suspendió
    // la sesión (llamada u otra app con control exclusivo); "inactive" =
    // la sesión ya no es la activa. En ambos casos no hay que pelear.
    try {
        return (typeof navigator !== "undefined" && navigator.audioSession)
            ? navigator.audioSession.state : null;
    } catch (e) { return null; }
}

function assertAudioSessionType() {
    // WebKit puede restablecer el tipo tras una interrupción; reafirmar
    // "playback" en cada gesto/reproducción conserva fondo y pantalla
    // bloqueada. Sin audioSession (Android) no hace nada.
    try {
        if (typeof navigator !== "undefined" && navigator.audioSession &&
            navigator.audioSession.type !== "playback") {
            navigator.audioSession.type = "playback";
        }
    } catch (e) { /* audioSession no disponible */ }
}

function isRecentAppSwitch(now) {
    return document.hidden && hiddenSince > 0 &&
        (now || Date.now()) - hiddenSince <= APP_SWITCH_WINDOW_MS;
}

function yieldToOtherAudio(pauseElement) {
    // Ceder en silencio: sin reintentos hasta volver a la app o pulsar
    // reproducir/reconectar. Si el sistema ni siquiera nos pausó (iPhone:
    // radio y TikTok sonando a la vez), nos pausamos nosotros.
    yieldingToOtherAudio = true;
    if (!interruptedAt) interruptedAt = Date.now();
    clearResumeTimer();
    clearHiddenYieldTimer();
    if (pauseElement && !audioPlayer.paused) {
        internalPauseReason = "yield";
        audioPlayer.pause();
    }
    setStatus("waitingOtherAudio");
    setPlaybackState("paused");
    updatePlayPauseButton();
    showReconnectButton();
}

function handleAudioSessionState() {
    const state = audioSessionState();
    if (!state || userStopped || playbackIntent !== "playing") return;
    if (state === "inactive") {
        // Otra app es la sesión activa: ceder aunque el elemento siga
        // sonando encima (caso iPhone con TikTok/YouTube).
        yieldToOtherAudio(true);
    } else if (state === "interrupted") {
        clearResumeTimer();
        if (isRecentAppSwitch()) {
            // Interrupción justo tras cambiar de app: otro audio manda.
            yieldToOtherAudio(true);
        } else {
            // Llamada con la app visible o bloqueo largo: esperar a que
            // el sistema devuelva la sesión ("active") sin reintentar.
            setStatus("loading");
        }
    } else if (state === "active" && audioPlayer.paused) {
        if (yieldingToOtherAudio && document.hidden) return; // seguimos cediendo
        quickPauseCount = 0;
        systemPauseTimes = [];
        yieldingToOtherAudio = false;
        resumeAttempts = 0;
        clearResumeTimer();
        scheduleResume("return", 300);
    }
}

function startAudioSessionWatch() {
    // En segundo plano iOS puede no pausarnos ni avisar por evento cuando
    // otra app empieza a sonar; vigilar el estado mientras estamos
    // ocultos y sonando. Solo actúa si audioSession existe (iOS/Safari).
    if (audioSessionWatchTimer || typeof setInterval === "undefined") return;
    if (!audioSessionState()) return;
    audioSessionWatchTimer = setInterval(() => {
        if (!document.hidden || playbackIntent !== "playing" || userStopped ||
            yieldingToOtherAudio) {
            stopAudioSessionWatch();
            return;
        }
        const state = audioSessionState();
        if (state && state !== "active") handleAudioSessionState();
    }, 2000);
}

function stopAudioSessionWatch() {
    if (audioSessionWatchTimer && typeof clearInterval !== "undefined") {
        clearInterval(audioSessionWatchTimer);
    }
    audioSessionWatchTimer = null;
}

function scheduleResume(reason, delayMs) {
    if (!currentStation || userStopped || playbackIntent !== "playing") return;
    if (yieldingToOtherAudio) return; // otra app tiene el audio: no pelear
    const sessionState = audioSessionState();
    if (sessionState === "interrupted" || sessionState === "inactive") return;
    if (reconnectTimeout) return; // un solo temporizador: no posponer sin fin
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
        setStatus("loading");
        return; // el evento "online" vuelve a intentarlo
    }
    if (resumeAttempts >= RESUME_DELAYS_MS.length) {
        playbackIntent = "paused";
        setStatus("playError");
        setPlaybackState("paused");
        updatePlayPauseButton();
        showReconnectButton();
        return;
    }
    const delay = typeof delayMs === "number"
        ? delayMs
        : RESUME_DELAYS_MS[Math.min(resumeAttempts, RESUME_DELAYS_MS.length - 1)];
    setStatus("loading");
    const generation = playbackGeneration;
    reconnectTimeout = setTimeout(() => {
        reconnectTimeout = null;
        if (generation !== playbackGeneration) return;
        attemptResume({
            // Recargar solo tras error real o interrupción larga, no en
            // cada intento breve: recargar también "pelea" por el audio.
            reload: reason === "error" || reason === "ended" || reason === "stalled" ||
                reason === "waiting" || needsLiveReload()
        });
    }, delay);
}

function attemptResume(options) {
    const opts = options || {};
    if (!currentStation || userStopped || playbackIntent !== "playing") return;
    if (yieldingToOtherAudio && !opts.manual) return;
    const sessionState = audioSessionState();
    if ((sessionState === "interrupted" || sessionState === "inactive") && !opts.manual) return;
    if (!audioPlayer.paused && !opts.reload) return;
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
        setStatus("loading");
        return;
    }
    const generation = playbackGeneration;
    const station = currentStation;
    if (resumeInFlightGeneration === generation) return; // sin doble play
    resumeInFlightGeneration = generation;
    isReconnecting = true;
    lastPlayAttemptAt = Date.now();
    if (!opts.manual) lastAutoResumeAt = lastPlayAttemptAt;
    resumeAttempts += 1;
    setStatus("loading");
    const playElement = () => {
        if (generation !== playbackGeneration || currentStation !== station ||
            playbackIntent !== "playing" || userStopped) {
            if (resumeInFlightGeneration === generation) resumeInFlightGeneration = 0;
            return;
        }
        // Sin acelerones de "ponerse al día": velocidad normal siempre.
        try { audioPlayer.playbackRate = 1; } catch (e) { /* noop */ }
        let playPromise;
        try { playPromise = audioPlayer.play(); } catch (error) {
            if (resumeInFlightGeneration === generation) resumeInFlightGeneration = 0;
            handlePlayFailure(error, generation);
            return;
        }
        if (playPromise && typeof playPromise.then === "function") {
            playPromise.then(() => {
                if (resumeInFlightGeneration === generation) resumeInFlightGeneration = 0;
            }, () => { /* el catch de abajo maneja el error */ });
        }
        if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch((error) => {
                if (resumeInFlightGeneration === generation) resumeInFlightGeneration = 0;
                if (generation !== playbackGeneration || currentStation !== station) return;
                handlePlayFailure(error, generation);
            });
        }
    };
    if (opts.reload || !audioPlayer.src) {
        // Recarga limpia al directo: pausar lo viejo, cargar lo nuevo y
        // sonar solo cuando puede sonar (canplay), sin solapes ni
        // buffer viejo. Si canplay no llega, un respaldo lo intenta.
        if (!audioPlayer.paused) {
            internalPauseReason = "reload";
            audioPlayer.pause();
        }
        audioPlayer.src = station.url_resolved;
        let settled = false;
        const onCanPlay = () => {
            if (settled) return;
            settled = true;
            if (typeof audioPlayer.removeEventListener === "function") {
                audioPlayer.removeEventListener("canplay", onCanPlay);
            }
            playElement();
        };
        audioPlayer.addEventListener("canplay", onCanPlay);
        try { audioPlayer.load(); } catch (e) { /* algunos navegadores no lo necesitan */ }
        setTimeout(onCanPlay, 2500);
    } else {
        playElement();
    }
}

function resumeAfterReturn() {
    // Volver a la app, recuperar foco o recuperar red: nueva oportunidad.
    if (!currentStation || userStopped || playbackIntent !== "playing") return;
    if (yieldingToOtherAudio && document.hidden) return; // otra app sigue mandando
    if (!document.hidden) {
        hiddenSince = 0;
        backgroundExplicit = false;
        clearHiddenYieldTimer();
    }
    if (!audioPlayer.paused && !interruptedAt && !yieldingToOtherAudio) return;
    resumeAttempts = 0;
    quickPauseCount = 0;
    systemPauseTimes = [];
    lastAutoResumeAt = 0;
    yieldingToOtherAudio = false;
    reconnectBtn.classList.add("hidden");
    clearResumeTimer();
    scheduleResume("return", 300);
}

// Sin controles nativos de <audio>: en Android su botón de pausa vive en un
// shadow DOM y no entrega el toque a la página, así que esa pausa se
// confundía con una interrupción y la radio se reconectaba sola. Ahora la
// pausa de la página es un botón propio (pauseByUser) y cualquier "pause"
// que llegue con intención "playing" es del sistema: llamada, otro audio o
// foco de audio. Esas sí reanudan.

audioPlayer.addEventListener("play", () => {
    if (currentStation && !userStopped && playbackIntent !== "paused") {
        playbackIntent = "playing";
        updatePlayPauseButton();
    }
});
audioPlayer.addEventListener("playing", () => {
    if (userStopped || playbackIntent !== "playing") {
        // Un play() en curso aterrizó después de pausar: respetar la pausa.
        audioPlayer.pause();
        setStatus(playbackIntent === "stopped" ? "stopped" : "paused");
        setPlaybackState(playbackIntent === "stopped" ? "none" : "paused");
        updatePlayPauseButton();
        return;
    }
    isReconnecting = false;
    interruptedAt = 0;
    pausedByUserAt = 0;
    resumeInFlightGeneration = 0;
    resumeAttempts = 0;
    lastPlayingAt = Date.now();
    clearResumeTimer();
    // No borrar intentos/pausas rápidas al primer "playing": si otra app
    // nos vuelve a pausar enseguida, hay que reconocer la pelea y ceder.
    // Solo un rato sonando estable limpia los contadores.
    if (stablePlayingTimer) clearTimeout(stablePlayingTimer);
    stablePlayingTimer = setTimeout(() => {
        stablePlayingTimer = null;
        resumeAttempts = 0;
        quickPauseCount = 0;
        systemPauseTimes = [];
    }, STABLE_PLAYING_MS);
    reconnectBtn.classList.add("hidden");
    setStatus("playing");
    setPlaybackState("playing");
    updatePlayPauseButton();
    updateMediaSession();
});
audioPlayer.addEventListener("pause", () => {
    if (internalPauseReason) {
        // Nos pausamos nosotros (ceder o recargar): no es interrupción.
        const reason = internalPauseReason;
        internalPauseReason = null;
        if (reason === "yield") {
            setStatus("waitingOtherAudio");
            setPlaybackState("paused");
            updatePlayPauseButton();
        }
        return;
    }
    if (userStopped || playbackIntent === "stopped") {
        setPlaybackState("none");
        return;
    }
    if (playbackIntent === "paused") {
        clearResumeTimer();
        setStatus("paused");
        setPlaybackState("paused");
        updatePlayPauseButton();
        return;
    }
    // Estaba sonando y nadie pidió pausa: interrupción del sistema.
    // iOS (llamada/otro audio) y Android (audio focus) llegan por aquí.
    if (!interruptedAt) interruptedAt = Date.now();
    if (stablePlayingTimer) { clearTimeout(stablePlayingTimer); stablePlayingTimer = null; }
    setPlaybackState("paused");
    const now = Date.now();
    systemPauseTimes = systemPauseTimes.filter((t) => now - t < 30000);
    systemPauseTimes.push(now);
    // Re-pausa poco después de un reintento automático: otra app tiene
    // el audio y nos lo quita. (Antes esto exigía resumeAttempts > 0,
    // pero "playing" lo ponía a cero y la pelea nunca se detectaba.)
    const quickRepause = lastAutoResumeAt > 0 &&
        now - lastAutoResumeAt < QUICK_REPAUSE_WINDOW_MS;
    if (quickRepause) quickPauseCount += 1;
    const sessionState = audioSessionState();
    if (sessionState === "inactive") { yieldToOtherAudio(); return; }
    if (sessionState === "interrupted") {
        if (isRecentAppSwitch(now)) { yieldToOtherAudio(); return; }
        // Llamada en iOS: esperar la señal de liberación, sin reintentos.
        clearResumeTimer();
        setStatus("loading");
        return;
    }
    if (isRecentAppSwitch(now)) {
        // Pausa poco después de ocultarse la página: el usuario cambió
        // a WhatsApp/YouTube/TikTok y puso otro audio. Ceder sin
        // reintentar: nada de intermitencia ni de interrumpir el short.
        yieldToOtherAudio();
        return;
    }
    if (quickPauseCount >= 1 || systemPauseTimes.length >= 3) {
        // Ya reintentamos y nos volvieron a pausar, o hay pausas
        // repetidas en poco tiempo (ducking/intermitencia en Android):
        // ceder en silencio hasta volver a la app o pulsar reproducir.
        yieldToOtherAudio();
        return;
    }
    // Primera interrupción sin cambio reciente de app: con la app
    // visible, reanudar pronto (llamada breve/sonido corto); con la
    // página oculta desde hace rato (bloqueo/fondo), un intento con
    // cautela por si fue una llamada. Si otra app sigue sonando, la
    // re-pausa rápida de arriba nos hará ceder.
    scheduleResume("interrupted", document.hidden ? 4000 : 1000);
});
audioPlayer.addEventListener("waiting", () => {
    if (!audioPlayer.paused && playbackIntent === "playing" && !userStopped) {
        setStatus("loading");
        // Solo vigilar si no avanza: "playing" cancela el temporizador.
        scheduleResume("waiting", 8000);
    }
});
audioPlayer.addEventListener("stalled", () => {
    if (playbackIntent === "playing" && !userStopped) scheduleResume("stalled", 5000);
});
audioPlayer.addEventListener("ended", () => {
    // Un directo no debería terminar: si termina, reconectar al directo.
    if (playbackIntent === "playing" && !userStopped) {
        if (!interruptedAt) interruptedAt = Date.now();
        scheduleResume("ended");
    }
});
audioPlayer.addEventListener("error", () => {
    if (!currentStation || userStopped || playbackIntent !== "playing") return;
    if (!interruptedAt) interruptedAt = Date.now();
    scheduleResume("error");
});

document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
        hiddenSince = 0;
        backgroundExplicit = false;
        clearHiddenYieldTimer();
        stopAudioSessionWatch();
        resumeAfterReturn();
    } else {
        if (!hiddenSince) hiddenSince = Date.now();
        startAudioSessionWatch();
        // Android: ceder al ocultarse sonando (salvo play explícito en
        // fondo). iOS: no, audioSession ya cede sin romper el fondo.
        scheduleAndroidHiddenYield();
        if (quickPauseCount >= 1 && playbackIntent === "playing" && audioPlayer.paused) {
            yieldToOtherAudio();
        }
    }
});
window.addEventListener("pagehide", () => {
    if (!hiddenSince) hiddenSince = Date.now();
    startAudioSessionWatch();
    scheduleAndroidHiddenYield();
});
window.addEventListener("focus", resumeAfterReturn);
window.addEventListener("pageshow", resumeAfterReturn);
window.addEventListener("online", resumeAfterReturn);

function reconnectAudio() {
    if (!currentStation) return;
    // Botón Reconectar: gesto del usuario, nueva serie de intentos.
    userStopped = false;
    playbackIntent = "playing";
    pausedByUserAt = 0;
    backgroundExplicit = false;
    clearHiddenYieldTimer();
    resumeAttempts = 0;
    quickPauseCount = 0;
    systemPauseTimes = [];
    lastAutoResumeAt = 0;
    yieldingToOtherAudio = false;
    playbackGeneration += 1;
    clearResumeTimer();
    reconnectBtn.classList.add("hidden");
    updatePlayPauseButton();
    attemptResume({ reload: true, manual: true });
}
function showReconnectButton() { reconnectBtn.classList.remove("hidden"); }
reconnectBtn.addEventListener("click", reconnectAudio);

// ====== FAVORITOS ======
function getFavorites() {
    try {
        const favs = JSON.parse(localStorage.getItem(FAV_KEY));
        return Array.isArray(favs) ? favs : [];
    } catch (e) { return []; }
}

function saveFavorites(favs) {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(favs)); } catch (e) { /* sin persistencia */ }
}

function toggleFavorite(station) {
    const favs = getFavorites();
    const idx = favs.findIndex((f) => stationId(f) === stationId(station));
    if (idx >= 0) {
        favs.splice(idx, 1);
    } else {
        favs.push({
            stationuuid: station.stationuuid || "",
            name: station.name,
            country: station.country,
            countrycode: station.countrycode || "",
            language: station.language,
            tags: station.tags,
            favicon: station.favicon || "",
            codec: station.codec || "",
            bitrate: station.bitrate || 0,
            homepage: station.homepage || "",
            url_resolved: station.url_resolved
        });
    }
    saveFavorites(favs);
    queues.favorites = favs;
    if (activeQueueName === "favorites") syncQueueIndex();
    if (currentStation && stationId(currentStation) === stationId(station)) updateFavButton();
}

function updateFavButton() {
    if (!currentStation) return;
    const isFav = getFavorites().some((f) => stationId(f) === stationId(currentStation));
    favBtn.classList.remove("hidden");
    favBtn.textContent = `${isFav ? "★" : "☆"} ${isFav ? t("inFavorites") : t("addFavorite")}`;
    favBtn.classList.toggle("is-fav", isFav);
    favBtn.setAttribute("aria-pressed", String(isFav));
}

function renderFavorites() {
    const favs = getFavorites();
    queues.favorites = favs;
    favoritesContainer.innerHTML = "";
    if (favs.length === 0) {
        const empty = document.createElement("p");
        empty.textContent = t("noFavorites");
        favoritesContainer.appendChild(empty);
        return;
    }
    favs.forEach((station) => favoritesContainer.appendChild(stationCard(station, "favorites")));
}

favBtn.addEventListener("click", () => {
    if (!currentStation) return;
    toggleFavorite(currentStation);
    updateFavButton();
    if (lastResults) renderStations(lastResults);
    renderFavorites();
});

// ====== PESTAÑAS ======
function switchTab(name) {
    tabs.forEach((tab) => {
        const active = tab.dataset.tab === name;
        tab.classList.toggle("active", active);
        tab.setAttribute("aria-pressed", String(active));
    });
    resultsContainer.classList.toggle("hidden", name !== "results");
    favoritesContainer.classList.toggle("hidden", name !== "favorites");
    if (name === "favorites") renderFavorites();
}
tabs.forEach((tab) => tab.addEventListener("click", () => switchTab(tab.dataset.tab)));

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

const iosModal = $("iosModal");
const closeModal = $("closeModal");
const isIOS = (/iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isStandalone = window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

if (isIOS && !isStandalone) {
    iosInstallBtn.classList.remove("hidden");
    iosInstallBtn.addEventListener("click", () => {
        iosModal.classList.remove("hidden");
        closeModal.focus();
    });
}

function closeIosModal() {
    iosModal.classList.add("hidden");
    iosInstallBtn.focus();
}
closeModal.addEventListener("click", closeIosModal);
iosModal.addEventListener("click", (e) => { if (e.target === iosModal) closeIosModal(); });
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !iosModal.classList.contains("hidden")) closeIosModal();
});

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch((e) => console.error("SW error:", e));
}

// ====== INICIALIZACIÓN ======
setupMediaSession();
(function setupAudioSession() {
    try {
        if (typeof navigator === "undefined" || !navigator.audioSession) return;
        navigator.audioSession.type = "playback";
        navigator.audioSession.addEventListener("statechange", handleAudioSessionState);
    } catch (e) { /* audioSession no disponible: sigue la estrategia general */ }
})();
if (appVersion) appVersion.textContent = APP_VERSION;
applyLanguage(detectLanguage(), false);
loadCountries();
loadLanguages();
searchForm.addEventListener("submit", searchStations);
