const checkRowWin = function (game, row) {
    const { board, prevPlayer } = game;

    return (
        board[row][0] === prevPlayer &&
        board[row][1] === prevPlayer &&
        board[row][2] === prevPlayer
    );
};

const checkColumnWin = function (game, column) {
    const { board, prevPlayer } = game;

    return (
        board[0][column] === prevPlayer &&
        board[1][column] === prevPlayer &&
        board[2][column] === prevPlayer
    );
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
        checkColumnWin(game, index) ||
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

module.exports = { checkGameOver, checkTie };
