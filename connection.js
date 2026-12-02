
/* ============================================
   ACSC CONTROL - V0.14.1
   Gestion automatique de la connexion ESP32
   ============================================ */

(() => {
    "use strict";

    const API_URL = "http://192.168.4.1/api/status";
    const CHECK_INTERVAL = 5000;
    const REQUEST_TIMEOUT = 3000;

    let checking = false;
    let connected = false;
    let deviceInfo = null;

    // Gestion des trois états de connexion
    function updateStatus(state) {

        const element = document.getElementById(
            "connection-status"
        );

        if (!element) return;

        const states = {
            simulation: {
                text: "Mode simulation",
                color: "#ffb347"
            },
            connecting: {
                text: "Recherche…",
                color: "#60a5fa"
            },
            connected: {
                text: "Connecté",
                color: "#4ade80"
            }
        };

        const status = states[state];

        element.textContent = status.text;
        element.style.color = status.color;
        element.style.setProperty("--connection-color", status.color);
        element.dataset.state = state;
    }

    // Vérification de la communication ESP32
    async function checkConnection() {

        if (checking) return;

        checking = true;

        if (!connected) {
            updateStatus("connecting");
        }

        const controller = new AbortController();

        const timeout = setTimeout(() => {
            controller.abort();
        }, REQUEST_TIMEOUT);

        try {

            const response = await fetch(API_URL, {
                method: "GET",
                mode: "cors",
                cache: "no-store",
                signal: controller.signal
            });

            if (!response.ok) {
                throw new Error("Réponse incorrecte");
            }

            const data = await response.json();

            if (
                data.connected !== true ||
                data.device !== "ACSC CONTROL" ||
                data.role !== "master"
            ) {
                throw new Error("ESP32 non reconnu");
            }

            if (!connected) {
                console.log(
                    "ACSC CONTROL : ESP32 connecté",
                    data
                );
            }

            connected = true;
            deviceInfo = data;

            updateStatus("connected");

        } catch (error) {

            console.debug("ACSC CONTROL : diagnostic connexion", error);

            if (connected) {
                console.log(
                    "ACSC CONTROL : connexion perdue"
                );
            }

            connected = false;
            deviceInfo = null;

            updateStatus("simulation");

        } finally {

            clearTimeout(timeout);
            checking = false;

        }
    }

    // Informations disponibles pour les futurs modes
    window.ACSCConnection = {
        isConnected: () => connected,
        getDeviceInfo: () => deviceInfo
            ? { ...deviceInfo }
            : null,
        reconnect: checkConnection
    };

    // Démarrage automatique
    function startConnectionManager() {

        const style = document.createElement("style");
        style.textContent = `
            body .header #connection-status[data-state] {
                font-size: 10px;
                flex-shrink: 0;
                background: transparent;
                border: 1px solid var(--connection-color);
            }
            body .header #connection-status[data-state]::before {
                background: var(--connection-color);
                box-shadow: none;
                flex-shrink: 0;
            }
        `;
        document.head.appendChild(style);

        updateStatus("simulation");

        checkConnection();

        setInterval(
            checkConnection,
            CHECK_INTERVAL
        );

        window.addEventListener(
            "online",
            checkConnection
        );

        document.addEventListener(
            "visibilitychange",
            () => {
                if (!document.hidden) {
                    checkConnection();
                }
            }
        );
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            startConnectionManager
        );
    } else {
        startConnectionManager();
    }

})();
