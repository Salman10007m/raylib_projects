const r = require("raylib");
const { getGame } = require("./game");

const running = () => !r.WindowShouldClose();

const setup = () => {
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(600, 750, "Tic-Tac-Toe");
    r.SetTargetFPS(60);

    return getGame();
};

const update = (game) => {
    const dt = r.GetFrameTime();
    game.update(dt);
};

const draw = (game) => {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);
    game.draw();
    r.EndDrawing();
};

const teardown = () => {
    r.CloseWindow();
};

module.exports = { running, setup, update, draw, teardown };
