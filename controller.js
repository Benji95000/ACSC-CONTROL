// Gestionnaire central : moteur local uniquement à ce stade.
'use strict';
const ACSCController = (() => {
    let simulation = null;
    return Object.freeze({
        registerSimulation(handlers) {
            simulation = Object.freeze({...handlers});
        },
        dispatch(command, value) {
            if (!simulation || !Object.hasOwn(simulation, command)) {
                throw new Error('Commande non disponible : ' + command);
            }
            return simulation[command](value);
        }
    });
})();
