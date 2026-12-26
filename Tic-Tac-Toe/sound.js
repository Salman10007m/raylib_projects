const r = require("raylib");

const loadSound = (name) => r.LoadSound(`./sounds/${name}.wav`);

const getSounds = () => {
    const sounds = {
        move: loadSound("move"),
        error: loadSound("error"),
        win: loadSound("win"),
        draw: loadSound("draw"),
    };

    return {
        play: (name) => r.PlaySound(sounds[name]),
        unload: () => {
            Object.values(sounds).forEach((sound) => r.UnloadSound(sound));
        },
    };
};

module.exports = { getSounds };
