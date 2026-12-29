const { getOpponent, getAvailableMoves, getNextBoard } = require("./board");

const { getResult } = require("./win_checker");

const BOT_MARK = "O";

const scoreResult = (cells, winner) => {
    if (winner === "") return 0;

    const score = getAvailableMoves(cells).length + 1;

    return winner === BOT_MARK ? score : -score;
};

const minimax = (cells, mark) => {
    const { isOver, winner } = getResult(cells);

    if (isOver) {
        return scoreResult(cells, winner);
    }

    const scores = getAvailableMoves(cells).map((move) =>
        minimax(getNextBoard(cells, move, mark), getOpponent(mark)),
    );

    return mark === BOT_MARK ? Math.max(...scores) : Math.min(...scores);
};

const getBestMove = (cells) => {
    const scoredMoves = getAvailableMoves(cells).map((move) => {
        const nextBoard = getNextBoard(cells, move, BOT_MARK);

        return {
            move,
            score: minimax(nextBoard, getOpponent(BOT_MARK)),
        };
    });

    return scoredMoves.reduce((best, current) =>
        current.score > best.score ? current : best,
    ).move;
};

module.exports = { getBestMove };
