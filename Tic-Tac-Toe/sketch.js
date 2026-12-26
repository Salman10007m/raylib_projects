const r = require("raylib");
const { SCREEN } = require("./config");
const { getGame } = require("./game");
const { getSounds } = require("./sound");

const running = () => !r.WindowShouldClose();

const setup = () => {
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(SCREEN.width, SCREEN.height, SCREEN.title);
    r.InitAudioDevice();
    r.SetTargetFPS(SCREEN.fps);

    const sounds = getSounds();

    return { game: getGame(sounds), sounds };
};

const update = ({ game }) => {
    game.update(r.GetFrameTime());
};

const draw = ({ game }) => {
    r.BeginDrawing();
    game.draw();
    r.EndDrawing();
};

const teardown = ({ sounds }) => {
    sounds.unload();
    r.CloseAudioDevice();
    r.CloseWindow();
};

module.exports = { running, setup, update, draw, teardown };
