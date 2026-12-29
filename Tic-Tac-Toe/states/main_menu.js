const { BUTTONS, STATES } = require("../config");
const { isClicked } = require("../input");
const { drawMainMenu } = require("../drawing");

const getMainMenu = () => {
    const update = (dt, changeState) => {
        if (isClicked(BUTTONS.onePlayer)) {
            changeState(STATES.PLAYER_SETUP, { isOnePlayer: true });
            return;
        }

        if (isClicked(BUTTONS.twoPlayers)) {
            changeState(STATES.PLAYER_SETUP, { isOnePlayer: false });
        }
    };

    const draw = () => {
        drawMainMenu();
    };

    const init = () => {};

    return {
        init,
        update,
        draw,
    };
};

module.exports = { getMainMenu };
