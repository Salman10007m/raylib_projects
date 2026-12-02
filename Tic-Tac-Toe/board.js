const createNewBoard = function () {
    return [
        ["", "", ""],
        ["", "", ""],
        ["", "", ""],
    ];
};

const isCellValid = function (row, column, boardSize) {
    return row < boardSize && row >= 0 && column < boardSize && column >= 0;
};

const isCellAvailable = function (row, column, boardSize, board) {
    return isCellValid(row, column, boardSize) && board[row][column] === "";
};

function getAvailableMoves(board) {
    const availableMoves = [];

    for (let row = 0; row < board.length; row++) {
        for (let column = 0; column < board[row].length; column++) {
            if (board[row][column] === "") {
                availableMoves.push({ row, column });
            }
        }
    }

    return availableMoves;
}

module.exports = { createNewBoard, isCellAvailable, getAvailableMoves };
