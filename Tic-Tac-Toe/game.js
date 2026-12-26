const r = require("raylib");
const { getMatch } = require("./match");

const getGame = () => {
    const match = getMatch();

    return {
        update: (dt) => {
            if (r.IsKeyPressed(r.KEY_R)) {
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
