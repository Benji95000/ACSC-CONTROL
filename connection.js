
/* ============================================
   ACSC CONTROL - V0.14.11
   Gestion automatique de la connexion ESP32
   ============================================ */

(() => {
    "use strict";

    const isLocal = location.origin === "http://192.168.4.1";
    const API_URL = "/api/status";
    const CHECK_INTERVAL = 5000;
    const REQUEST_TIMEOUT = 3000;

    const diag=window.ACSCDiag||[];
    let panel;
    function mark(name){diag.push(name+' : '+Math.round(performance.now())+' ms'); if(diag.length>40)diag.splice(12,diag.length-40); if(panel)panel.textContent=diag.join('\n');}
    window.ACSCMark = mark;
    let checking = false;
    let failures = 0;
    let ready = false;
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

        if (!isLocal || !ready || checking) return;

        checking = true;
        const started=performance.now(); mark("API début");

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
                mode: "same-origin",
                cache: "no-store",
                signal: controller.signal
            });

            if (!response.ok) {
                throw new Error("Réponse incorrecte");
            }

            const data = await response.json();
            mark("API réponse en "+Math.round(performance.now()-started)+" ms");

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

            failures = 0;
            connected = true;
            deviceInfo = data;

            updateStatus("connected");
            mark("Bouton vert");

        } catch (error) {

            mark("API échec après "+Math.round(performance.now()-started)+" ms ("+error.name+")");
            console.debug("ACSC CONTROL : diagnostic connexion", error);

            failures++;
            if (connected && failures < 2) { mark("Nouvelle vérification prévue"); return; }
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

        panel=document.createElement('pre'); panel.style.cssText='white-space:pre-wrap;text-align:left;font-size:12px;padding:12px'; document.querySelector('footer').before(panel); mark('Gestion connexion prête');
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
            if (isLocal) { checkConnection(); return; }
            if (window.ACSCJoinPanels) window.ACSCJoinPanels(); else checkConnection();
        };
        updateStatus("simulation");
        ready = true;
        if (!isLocal) return;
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

    if (document.getElementById("connection-status") && document.querySelector("footer")) {
        startConnectionManager();
    } else {
        document.addEventListener("DOMContentLoaded", startConnectionManager, {once:true});
    }

})();
