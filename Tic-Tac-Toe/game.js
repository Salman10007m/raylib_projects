const { createNewBoard } = require("./board");

const changeCurrentPlayer = function (currentPlayer) {
    return currentPlayer === "X" ? "O" : "X";
};

const placeMark = function (game, row, column) {
    game.prevPlayer = game.currentPlayer;
    game.board[row][column] = game.currentPlayer;
    game.currentPlayer = changeCurrentPlayer(game.currentPlayer);
};

const resetGame = function (game) {
    game.board = createNewBoard();
    game.currentPlayer = "X";
    game.prevPlayer = "O";
    game.over = false;
    game.tie = false;
};

module.exports = { resetGame, placeMark };
