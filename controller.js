'use strict';
const ACSCController = Object.freeze({
    registerSimulation(handlers) {
        for (const [command, handler] of Object.entries(handlers)) ACSCSimulation.register('shotclock', command, handler);
    },
    dispatch(command, value, mode = 'shotclock', receiver) {
        // Le statut Wi-Fi ne signifie pas que le firmware sait piloter les panneaux.
        const result = ACSCSimulation.execute(mode, command, value, receiver);
        // V0.20 mirrors approved activity commands to the ESP32 authority.
        // The local handler remains the presentation/simulation layer.
        window.ACSCActivityV20?.afterDispatch(mode, command, value, receiver);
        return result;
    },
    bind(element, mode, command, handler) {
        ACSCSimulation.register(mode, command, handler);
        element.onclick = function(event) { return ACSCController.dispatch(command, event, mode, this); };
    }
});
