const r = require("raylib");
const { SCREEN } = require("./config");
const { getGame } = require("./game");

const running = () => !r.WindowShouldClose();

const setup = () => {
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(SCREEN.width, SCREEN.height, SCREEN.title);
    r.SetTargetFPS(SCREEN.fps);

    return getGame();
};

const update = (game) => {
    game.update(r.GetFrameTime());
};

const draw = (game) => {
    r.BeginDrawing();
    game.draw();
    r.EndDrawing();
};

const teardown = () => {
    r.CloseWindow();
};

module.exports = { running, setup, update, draw, teardown };
