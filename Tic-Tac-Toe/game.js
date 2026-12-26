const r = require("raylib");
const { getMatch } = require("./match");
const { isClicked } = require("./input");
const { BUTTONS, BOT_NAME } = require("./config");

const getGame = () => {
    const match = getMatch({
        X: { name: "Human", isBot: false },
        O: { name: BOT_NAME, isBot: true },
    });

    return {
        update: (dt) => {
            if (r.IsKeyPressed(r.KEY_R) || isClicked(BUTTONS.restart)) {
                match.restart();
                return;
            }

            match.update(dt);
        },

        draw: () => {
            match.draw();
        },
    };
};

module.exports = { getGame };
