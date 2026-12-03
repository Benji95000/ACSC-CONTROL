// Adaptateur local : conserve les moteurs historiques et leurs cadences.
'use strict';
const ACSCSimulation = (() => {
    const handlers = new Map();
    return Object.freeze({
        register(mode, command, handler) {
            if (typeof handler !== 'function') throw new TypeError('Commande invalide');
            handlers.set(mode + ':' + command, handler);
        },
        execute(mode, command, value, receiver) {
            const handler = handlers.get(mode + ':' + command);
            if (!handler) throw new Error('Commande locale indisponible : ' + mode + ':' + command);
            return handler.call(receiver, value);
        },
        schedule(handler, period) { return setInterval(handler, period); }
    });
})();
