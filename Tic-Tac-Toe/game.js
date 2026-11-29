const r = require("raylib");

const createNewBoard = function () {
    return [
        ["", "", ""],
        ["", "", ""],
        ["", "", ""],
    ];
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

const resetGame = function (game) {
    game.board = createNewBoard();
    game.currentPlayer = "X";
    game.prevPlayer = "";
    game.over = false;
    game.tie = false;
};

module.exports = { handlePlayerMove, resetGame, createNewBoard };
