const { getAvailableMoves } = require("./board");

const WINNING_LINES = [
    [
        [0, 0],
        [0, 1],
        [0, 2],
    ],
    [
        [1, 0],
        [1, 1],
        [1, 2],
    ],
    [
        [2, 0],
        [2, 1],
        [2, 2],
    ],
    [
        [0, 0],
        [1, 0],
        [2, 0],
    ],
    [
        [0, 1],
        [1, 1],
        [2, 1],
    ],
    [
        [0, 2],
        [1, 2],
        [2, 2],
    ],
    [
        [0, 0],
        [1, 1],
        [2, 2],
    ],
    [
        [0, 2],
        [1, 1],
        [2, 0],
    ],
];

const isWinningLine = (board, line) => {
    const [[firstRow, firstColumn]] = line;
    const mark = board[firstRow][firstColumn];

    return (
        mark !== "" &&
        line.every(([row, column]) => board[row][column] === mark)
    );
};

const getResult = (board) => {
    const line = WINNING_LINES.find((each) => isWinningLine(board, each));

    if (line) {
        const [[row, column]] = line;
        return { isOver: true, winner: board[row][column], line };
    }

    const isFull = getAvailableMoves(board).length === 0;
    return { isOver: isFull, winner: "", line: [] };
};

module.exports = { getResult };
