const r = require("raylib");
const { drawBoardMarks, drawGrids, drawGameStatus } = require("./drawing");
const { checkGameOver, checkTie } = require("./win-checker");
const { handlePlayerMove, resetGame, createNewBoard } = require("./game");

const running = function () {
    return !r.WindowShouldClose();
};

const setup = function () {
    const screen = { width: 600, height: 750, title: "Tic-Tac-Toe" };
    const boardSize = 3;

    const boardArea = {
        x: 30,
        y: 100,
        width: 540,
        height: 540,
    };

    const cell = {
        width: boardArea.width / boardSize,
        height: boardArea.height / boardSize,
    };

    const game = {
        board: createNewBoard(),
        size: boardSize,
        currentPlayer: "X",
        prevPlayer: "",
        over: false,
        tie: false,
    };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.width, screen.height, screen.title);
    r.SetTargetFPS(60);

    return { cell, screen, boardArea, game };
};

const update = function (world) {
    const { game } = world;

    if (r.IsKeyPressed(r.KEY_R)) {
        resetGame(game);
        return;
    }

    if (game.over || game.tie) {
        return;
    }

    if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
        handlePlayerMove(world);
        checkGameOver(game);
        checkTie(game);
    }
};

const draw = function (world) {
    const { cell, boardArea, game } = world;
    const { board, size: boardSize } = game;

    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    drawGameStatus(game);
    drawGrids(boardSize, cell, boardArea);
    drawBoardMarks(boardSize, cell, boardArea, board);

    r.DrawText("PRESS 'R' TO RESTART", 150, 680, 22, r.WHITE);

    r.EndDrawing();
};

const teardown = function () {
    r.CloseWindow();
};

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};
