// Point d'entrée réservé au futur protocole ESP32. Aucun envoi de commande en V0.15.4.
'use strict';
const ACSCTransport = Object.freeze({
    available: false,
    async status() {
        if (location.origin !== 'http://192.168.4.1') throw new Error('Connexion locale requise');
        const response = await fetch('/api/status', {cache:'no-store'});
        if (!response.ok) throw new Error('État ESP32 indisponible');
        return response.json();
    },
    execute() { throw new Error('Pilotage réel non implémenté'); }
});
