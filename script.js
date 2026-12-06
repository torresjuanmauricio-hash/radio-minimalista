// ====== REPRODUCTOR CON RECONEXIÓN AUTOMÁTICA ======
let reconnectTimeout = null;
let isReconnecting = false;

function isSecureUrl(url) {
    try {
        const parsed = new URL(url);
        return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
        return false;
    }
}
function playStation(station) {if (!isSecureUrl(station.url_resolved)) {
        alert("Esta emisora usa un protocolo inseguro y no se puede reproducir.");
        return;
    }
    currentStation = station;
    currentStationText.textContent = `Reproduciendo: ${station.name}`;
    audioPlayer.src = station.url_resolved;
    playerContainer.classList.remove("hidden");
    reconnectBtn.classList.add("hidden");
    updateFavButton();
    
    // Limpiar timeout anterior
    if (reconnectTimeout) {
        clearTimeout(reconnectTimeout);
        reconnectTimeout = null;
    }
    
    audioPlayer.play().catch(error => {
        console.error("Error al reproducir:", error);
        showReconnectButton();
    });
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
    // Detectar si la pausa es por problema de red en iOS
    if (currentStation && !audioPlayer.ended && !audioPlayer.paused) {
        scheduleReconnect();
    }
});

function scheduleReconnect() {
    if (isReconnecting || !currentStation) return;
    
    if (reconnectTimeout) clearTimeout(reconnectTimeout);
    
    reconnectTimeout = setTimeout(() => {
        reconnectAudio();
    }, 3000); // Esperar 3 segundos antes de reconectar
}

function reconnectAudio() {
    if (!currentStation) return;
    
    isReconnecting = true;
    console.log("Intentando reconectar...");
    
    // Recargar el stream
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

// Detección iOS con modal de instrucciones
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

closeModal.addEventListener("click", () => {
    iosModal.classList.add("hidden");
});

// Cerrar modal al hacer clic fuera
iosModal.addEventListener("click", (e) => {
    if (e.target === iosModal) {
        iosModal.classList.add("hidden");
    }
});

// ====== SERVICE WORKER ======
if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(e => console.error("SW error:", e));
}

// ====== INICIALIZACIÓN ======
loadCountries();
loadLanguages();
searchForm.addEventListener("submit", searchStations);
favBtn.addEventListener("click", () => { if (currentStation) toggleFavorite(currentStation); updateFavButton(); });
