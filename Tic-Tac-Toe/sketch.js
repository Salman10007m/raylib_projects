const r = require("raylib");
const {
    drawBoardMarks,
    drawGrids,
    drawGameStatus,
    drawResetText,
} = require("./drawing");
const { getResult } = require("./win_checker");
const { resetGame } = require("./game");
const { handlePlayerMove, handleBotMove } = require("./input");
const { createBoard } = require("./board");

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
        board: createBoard(),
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

const updateResult = function (game) {
    const { isOver, winner } = getResult(game.board);

    game.over = winner !== "";
    game.tie = isOver && winner === "";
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
        const isMoveValid = handlePlayerMove(world);

        if (!isMoveValid) {
            return;
        }

        updateResult(game);

        // The bot must not move after the match has ended.
        if (game.over || game.tie) {
            return;
        }

        handleBotMove(game);
        updateResult(game);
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
    drawResetText();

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
