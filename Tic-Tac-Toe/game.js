const { getStateMachine } = require("./state_machine");
const { STATES } = require("./config");
const { getMainMenu } = require("./states/main_menu");
const { getPlayerSetup } = require("./states/player_setup");
const { getMatch } = require("./states/match");

const getGame = (sounds) => {
    const states = {
        [STATES.MAIN_MENU]: getMainMenu(),
        [STATES.PLAYER_SETUP]: getPlayerSetup(),
        [STATES.MATCH]: getMatch(sounds),
    };

    const stateMachine = getStateMachine(states, STATES.MAIN_MENU);

    return {
        update: (dt) => stateMachine.update(dt),
        draw: () => stateMachine.draw(),
    };
};

module.exports = { getGame };
