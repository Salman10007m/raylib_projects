const r = require("raylib");

const running = function () {
    return !r.WindowShouldClose();
};

const createNewBoard = function () {
    return [
        ["", "", ""],
        ["", "", ""],
        ["", "", ""],
    ];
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

const getCellFromMouse = function (mousePosition, cell, boardArea) {
    const x = mousePosition.x - boardArea.x;
    const y = mousePosition.y - boardArea.y;

    const column = Math.floor(x / cell.width);
    const row = Math.floor(y / cell.height);

    return [row, column];
};

const isCellValid = function (row, column, boardSize) {
    return row < boardSize && row >= 0 && column < boardSize && column >= 0;
};

const isCellAvailable = function (row, column, boardSize, board) {
    return isCellValid(row, column, boardSize) && board[row][column] === "";
};

const changeCurrentPlayer = function (currentPlayer) {
    return currentPlayer === "X" ? "O" : "X";
};

const placeMark = function (game, row, column) {
    game.prevPlayer = game.currentPlayer;
    game.board[row][column] = game.currentPlayer;

    game.currentPlayer = changeCurrentPlayer(game.currentPlayer);
};

const checkRowWin = function (game, row) {
    const { board, prevPlayer } = game;

    return (
        board[row][0] === prevPlayer &&
        board[row][1] === prevPlayer &&
        board[row][2] === prevPlayer
    );
};

const checkColumWin = function (game, column) {
    const { board, prevPlayer } = game;

    return (
        board[0][column] === prevPlayer &&
        board[1][column] === prevPlayer &&
        board[2][column] === prevPlayer
    );
};

const handlePlayerMove = function (world) {
    const { game, cell, boardArea } = world;
    const { board, size: boardSize } = game;

    const [row, column] = getCellFromMouse(
        r.GetMousePosition(),
        cell,
        boardArea,
    );

    if (isCellAvailable(row, column, boardSize, board)) {
        placeMark(game, row, column);
    }
};

const checkLeftDiagonal = function (board, prevPlayer) {
    return (
        board[0][0] === prevPlayer &&
        board[1][1] === prevPlayer &&
        board[2][2] === prevPlayer
    );
};

const checkRightDiagonal = function (board, prevPlayer) {
    return (
        board[0][2] === prevPlayer &&
        board[1][1] === prevPlayer &&
        board[2][0] === prevPlayer
    );
};

const checkDiagonalWin = function (game) {
    const { board, prevPlayer } = game;

    return (
        checkLeftDiagonal(board, prevPlayer) ||
        checkRightDiagonal(board, prevPlayer)
    );
};

const isGameOver = function (game, index) {
    return (
        checkColumWin(game, index) ||
        checkRowWin(game, index) ||
        checkDiagonalWin(game)
    );
};

const checkGameOver = function (game) {
    for (let index = 0; index < game.size; index++) {
        if (isGameOver(game, index)) {
            game.over = true;
            return;
        }
    }
};

const isBoardFull = function (game) {
    const { board, size: boardSize } = game;

    for (let row = 0; row < boardSize; row++) {
        for (let column = 0; column < boardSize; column++) {
            if (board[row][column] === "") {
                return false;
            }
        }
    }

    return true;
};

const checkTie = function (game) {
    if (game.over) return;

    if (isBoardFull(game)) {
        game.tie = true;
    }
};

const resetGame = function (game) {
    game.board = createNewBoard();
    game.currentPlayer = "X";
    game.prevPlayer = "";
    game.over = false;
    game.tie = false;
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

const drawVerticalLine = function (lineIndex, cell, boardArea) {
    const x = boardArea.x + lineIndex * cell.width;

    const startPosition = { x, y: boardArea.y };
    const endPosition = {
        x,
        y: boardArea.y + boardArea.height,
    };

    r.DrawLineEx(startPosition, endPosition, 10, r.WHITE);
};

const drawHorizontalLine = function (lineIndex, cell, boardArea) {
    const y = boardArea.y + lineIndex * cell.height;

    const startPosition = { x: boardArea.x, y };
    const endPosition = {
        x: boardArea.x + boardArea.width,
        y,
    };

    r.DrawLineEx(startPosition, endPosition, 10, r.WHITE);
};

const drawGrid = function (lineIndex, cell, boardArea) {
    drawHorizontalLine(lineIndex, cell, boardArea);
    drawVerticalLine(lineIndex, cell, boardArea);
};

const drawGrids = function (boardSize, cell, boardArea) {
    for (let lineIndex = 0; lineIndex <= boardSize; lineIndex++) {
        drawGrid(lineIndex, cell, boardArea);
    }
};

const calculateTextPosition = function (index, size, offset) {
    return index * size + size / 2 - offset;
};

const drawMark = function (board, cell, boardArea, row, column) {
    if (board[row][column] === "") {
        return;
    }

    const centerX = boardArea.x + calculateTextPosition(column, cell.width, 45);
    const centerY = boardArea.y + calculateTextPosition(row, cell.height, 70);

    r.DrawText(`${board[row][column]}`, centerX, centerY, 150, r.WHITE);
};

const drawBoardMarks = function (boardSize, cell, boardArea, board) {
    for (let row = 0; row < boardSize; row++) {
        for (let column = 0; column < boardSize; column++) {
            drawMark(board, cell, boardArea, row, column);
        }
    }
};

const drawGameStatus = function (game) {
    let message;
    let color = r.WHITE;

    if (game.over) {
        message = `${game.prevPlayer} Wins!`;
        color = r.GREEN;
    } else if (game.tie) {
        message = "It's a Draw!";
        color = r.YELLOW;
    } else {
        message = `${game.currentPlayer}'s Turn`;
    }

    r.DrawText(message, 200, 30, 40, color);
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
