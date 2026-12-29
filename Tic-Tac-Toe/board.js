const getOpponent = (mark) => (mark === "X" ? "O" : "X");

const getAvailableMoves = (cells) => {
    const moves = [];

    for (let row = 0; row < cells.length; row++) {
        for (let column = 0; column < cells[row].length; column++) {
            if (cells[row][column] === "") {
                moves.push({ row, column });
            }
        }
    }

    return moves;
};

const getNextBoard = (cells, move, mark) => {
    const nextBoard = cells.map((row) => [...row]);
    nextBoard[move.row][move.column] = mark;

    return nextBoard;
};

const getBoard = () => {
    const cells = [
        ["", "", ""],
        ["", "", ""],
        ["", "", ""],
    ];

    const reset = () => {
        for (const row of cells) {
            row.fill("");
        }
    };

    const isCellValid = ({ row, column }) => {
        return (
            row >= 0 &&
            row < cells.length &&
            column >= 0 &&
            column < cells[row].length
        );
    };

    const isCellAvailable = ({ row, column }) => {
        return isCellValid({ row, column }) && cells[row][column] === "";
    };

    const placeMark = (move, mark) => {
        if (!isCellAvailable(move)) return;

        cells[move.row][move.column] = mark;
    };

    return {
        cells,
        reset,
        isCellAvailable,
        placeMark,
    };
};

module.exports = {
    getBoard,
    getOpponent,
    getAvailableMoves,
    getNextBoard,
};
