const createBoard = () => [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
];

const getOpponent = (mark) => (mark === "X" ? "O" : "X");

const isCellValid = (board, { row, column }) => {
    return (
        row >= 0 && row < board.length && column >= 0 && column < board.length
    );
};

const isCellAvailable = (board, cell) => {
    return isCellValid(board, cell) && board[cell.row][cell.column] === "";
};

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

const placeMark = (board, move, mark) => {
    const newBoard = board.map((row) => [...row]);

    for (let row = 0; row < newBoard.length; row++) {
        for (let column = 0; column < newBoard[row].length; column++) {
            if (row === move.row && column === move.column) {
                newBoard[row][column] = mark;
            }
        }
    }

    return newBoard;
};

module.exports = {
    createBoard,
    getOpponent,
    isCellAvailable,
    getAvailableMoves,
    placeMark,
};
