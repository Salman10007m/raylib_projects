const createBoard = () => [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
];

const getOpponent = (mark) => (mark === "X" ? "O" : "X");

const isCellValid = (board, { row, column }) =>
    row >= 0 && row < board.length && column >= 0 && column < board.length;

const isCellAvailable = (board, cell) =>
    isCellValid(board, cell) && board[cell.row][cell.column] === "";

const getAvailableMoves = (board) => {
    const moves = [];

    for (let row = 0; row < board.length; row++) {
        for (let column = 0; column < board.length; column++) {
            if (board[row][column] === "") {
                moves.push({ row, column });
            }
        }
    }

    return moves;
};

const placeMark = (board, move, mark) =>
    board.map((cells, row) =>
        cells.map((cell, column) =>
            row === move.row && column === move.column ? mark : cell,
        ),
    );

module.exports = {
    createBoard,
    getOpponent,
    isCellAvailable,
    getAvailableMoves,
    placeMark,
};
