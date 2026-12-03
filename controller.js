'use strict';
const ACSCController = Object.freeze({
    registerSimulation(handlers) {
        for (const [command, handler] of Object.entries(handlers)) ACSCSimulation.register('shotclock', command, handler);
    },
    dispatch(command, value, mode = 'shotclock', receiver) {
        // Le statut Wi-Fi ne signifie pas que le firmware sait piloter les panneaux.
        return ACSCSimulation.execute(mode, command, value, receiver);
    },
    bind(element, mode, command, handler) {
        ACSCSimulation.register(mode, command, handler);
        element.onclick = function(event) { return ACSCController.dispatch(command, event, mode, this); };
    }
});
