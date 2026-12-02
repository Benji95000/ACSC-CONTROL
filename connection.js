
/* ============================================
   ACSC CONTROL - V0.14.1
   Gestion automatique de la connexion ESP32
   ============================================ */

(() => {
    "use strict";

    const LOCAL_ORIGIN = "http://192.168.4.1";
    const isLocal = location.origin === LOCAL_ORIGIN;
    const API_URL = isLocal ? "/api/status" : LOCAL_ORIGIN + "/api/status";
    let lastProbe = null;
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
                text: "Connecter les panneaux",
                color: "#ffb347"
            },
            connecting: {
                text: "Connexion en cours…",
                color: "#60a5fa"
            },
            connected: {
                text: "Panneaux connectés",
                color: "#4ade80"
            }
        };

        const status = states[state];

        element.textContent = status.text;
        element.disabled = state === "connecting";
        element.style.color = status.color;
        element.style.setProperty("--connection-color", status.color);
        element.dataset.state = state;
    }

    // Vérification de la communication ESP32
    async function checkConnection() {

        if (checking) return;

        checking = true;
        const started = performance.now();
        let result = "échec";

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
                mode: isLocal ? "same-origin" : "cors",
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

            result = "OK";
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
            lastProbe = `${result} — ${Math.round(performance.now()-started)} ms`;
            showDiagnostics();

        }
    }

    function showDiagnostics() {
        const el = document.getElementById("connection-diagnostics");
        if (!el) return;
        const nav = performance.getEntriesByType("navigation")[0];
        const ms = n => Math.round(n) + " ms";
        el.textContent = (isLocal ? "Interface ESP32" : "Interface principale") +
            (nav ? " | Réponse HTML : " + ms(nav.responseStart) +
            " | Fin HTML : " + ms(nav.responseEnd) +
            " | Scripts prêts : " + ms(nav.domInteractive) : "") +
            " | API : " + (lastProbe || "non testée");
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
            body .header { flex-wrap: wrap; }
            body .header #connection-status[data-state] {
                font-size: 16px;
                font-weight: 600;
                flex-basis: 100%;
                min-height: 48px;
                justify-content: center;
                margin: 4px 0;
                border-radius: 10px;
                cursor: pointer;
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

        document.getElementById("connection-status").onclick = () => {
            if (isLocal || connected || !window.ACSCJoinPanels) { checkConnection(); return; }
            window.ACSCJoinPanels();
        };
        updateStatus(connected ? "connected" : checking ? "connecting" : "simulation");
        const diagnostic = document.createElement("p");
        diagnostic.id = "connection-diagnostics";
        diagnostic.style.cssText = "font-size:11px;opacity:.75;overflow-wrap:anywhere";
        document.querySelector("footer")?.append(diagnostic);
        showDiagnostics();
        if (isLocal) {
            checkConnection();
            setInterval(checkConnection, CHECK_INTERVAL);
            window.addEventListener("online", checkConnection);
            document.addEventListener("visibilitychange", () => {
                if (!document.hidden) checkConnection();
            });
        }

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
