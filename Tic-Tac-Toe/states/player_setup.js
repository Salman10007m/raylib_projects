const r = require("raylib");
const { BUTTONS, NAME_FIELDS, BOT_NAME, STATES } = require("../config");
const { isClicked, readName } = require("../input");
const { drawPlayerSetup } = require("../drawing");

const createPlayers = (names, isOnePlayer) => {
    const [first, second] = names.map(
        (name, index) => name.trim() || `Player ${index + 1}`,
    );

    return {
        X: { name: first, isBot: false },
        O: {
            name: isOnePlayer ? BOT_NAME : second,
            isBot: isOnePlayer,
        },
    };
};

const getPlayerSetup = () => {
    const names = ["", ""];
    let isOnePlayer;
    let activeField = 0;

    const getFieldCount = () => Number(!isOnePlayer) + 1;

    const selectField = () => {
        const fields = NAME_FIELDS.slice(0, getFieldCount());
        const clickedField = fields.findIndex(isClicked);

        if (clickedField !== -1) {
            activeField = clickedField;
        }

        if (r.IsKeyPressed(r.KEY_TAB)) {
            activeField = (activeField + 1) % getFieldCount();
        }
    };

    const updateInput = () => {
        selectField();
        names[activeField] = readName(names[activeField]);
    };

    const startMatch = (changeState) => {
        const players = createPlayers(names, isOnePlayer);
        changeState(STATES.MATCH, players);
    };

    const moveToNextField = (changeState) => {
        const isFieldLeft = activeField < getFieldCount() - 1;
        if (!isFieldLeft) {
            startMatch(changeState);
            return;
        }

        activeField++;
    };

    const update = (dt, changeState) => {
        if (isClicked(BUTTONS.back)) {
            changeState(STATES.MAIN_MENU);
            return;
        }

        updateInput();

        if (r.IsKeyPressed(r.KEY_ENTER)) {
            moveToNextField(changeState);
            return;
        }

        if (isClicked(BUTTONS.start)) {
            startMatch(changeState);
        }
    };

    const draw = () => {
        drawPlayerSetup(names.slice(0, getFieldCount()), activeField);
    };

    const init = (data) => {
        isOnePlayer = data.isOnePlayer;
        activeField = 0;
        names.fill("");
    };

    return {
        init,
        update,
        draw,
    };
};

module.exports = { getPlayerSetup, createPlayers };
