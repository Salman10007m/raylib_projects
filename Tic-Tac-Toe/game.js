const r = require("raylib");
const { BUTTONS } = require("./config");
const { getMenu } = require("./menu");
const { getMatch } = require("./match");
const { isClicked } = require("./input");

const getGame = (sounds) => {
    const menu = getMenu();
    let match;

    const updateMenu = () => {
        const players = menu.update();

        if (players) {
            match = getMatch(players, sounds);
        }
    };

    const updateMatch = (dt) => {
        if (r.IsKeyPressed(r.KEY_M) || isClicked(BUTTONS.menu)) {
            match = undefined;
            menu.reset();
            return;
        }

        if (r.IsKeyPressed(r.KEY_R) || isClicked(BUTTONS.restart)) {
            match.restart();
            return;
        }

        match.update(dt);
    };

    return {
        update: (dt) => {
            if (match) {
                updateMatch(dt);
                return;
            }

            updateMenu();
        },

        draw: () => {
            if (match) {
                match.draw();
                return;
            }

            menu.draw();
        },
    };
};

module.exports = { getGame };
