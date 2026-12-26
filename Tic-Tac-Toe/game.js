const board = require("./board");

const placeMark = function (game, row, column) {
    const move = { row, column };

    game.prevPlayer = game.currentPlayer;
    game.board = board.placeMark(game.board, move, game.currentPlayer);
    game.currentPlayer = board.getOpponent(game.currentPlayer);
};

const resetGame = function (game) {
    game.board = board.createBoard();
    game.currentPlayer = "X";
    game.prevPlayer = "O";
    game.over = false;
    game.tie = false;
};

module.exports = { resetGame, placeMark };
