const r = require("raylib");
const { BUTTONS, NAME_FIELDS, BOT_NAME } = require("./config");
const { isClicked, readName } = require("./input");
const { drawModeChoice, drawNameEntry } = require("./drawing");

const createPlayers = (names, isOnePlayer) => {
    const [first, second] = names.map(
        (name, index) => name.trim() || `Player ${index + 1}`,
    );
    const opponent = isOnePlayer ? BOT_NAME : second;

    return {
        X: { name: first, isBot: false },
        O: { name: opponent, isBot: isOnePlayer },
    };
};

const getMenu = () => {
    const names = ["", ""];
    let window = "mode";
    let isOnePlayer = true;
    let activeField = 0;

    const getFieldCount = () => (isOnePlayer ? 1 : 2);

    const chooseMode = (onePlayer) => {
        isOnePlayer = onePlayer;
        activeField = 0;
        window = "names";
    };

    const updateModeChoice = () => {
        if (isClicked(BUTTONS.onePlayer)) {
            chooseMode(true);
        }

        if (isClicked(BUTTONS.twoPlayers)) {
            chooseMode(false);
        }
    };

    const selectField = () => {
        const fields = NAME_FIELDS.slice(0, getFieldCount());
        const clicked = fields.findIndex(isClicked);

        if (clicked !== -1) {
            activeField = clicked;
        }

        if (r.IsKeyPressed(r.KEY_TAB)) {
            activeField = (activeField + 1) % getFieldCount();
        }
    };

    const updateNames = () => {
        if (isClicked(BUTTONS.back)) {
            window = "mode";
            return;
        }

        selectField();
        names[activeField] = readName(names[activeField]);

        const isEnter = r.IsKeyPressed(r.KEY_ENTER);

        if (isEnter && activeField < getFieldCount() - 1) {
            activeField = activeField + 1;
            return;
        }

        if (isEnter || isClicked(BUTTONS.start)) {
            return createPlayers(names, isOnePlayer);
        }
    };

    return {
        update: () => {
            if (window === "mode") {
                updateModeChoice();
                return;
            }

            return updateNames();
        },

        draw: () => {
            if (window === "mode") {
                drawModeChoice();
                return;
            }

            drawNameEntry(names.slice(0, getFieldCount()), activeField);
        },

        reset: () => {
            window = "mode";
        },
    };
};

module.exports = { getMenu, createPlayers };
