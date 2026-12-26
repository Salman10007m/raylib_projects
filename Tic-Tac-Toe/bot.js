const { getAvailableMoves, placeMark, getOpponent } = require("./board");
const { getResult } = require("./win_checker");

const BOT_MARK = "O";

const scoreResult = (board, winner) => {
    if (winner === "") return 0;

    const score = getAvailableMoves(board).length + 1;
    return winner === BOT_MARK ? score : -score;
};

const minimax = (board, mark) => {
    const { isOver, winner } = getResult(board);

    if (isOver) {
        return scoreResult(board, winner);
    }

    const scores = getAvailableMoves(board).map((move) =>
        minimax(placeMark(board, move, mark), getOpponent(mark)),
    );

    return mark === BOT_MARK ? Math.max(...scores) : Math.min(...scores);
};

const getBestMove = (board) => {
    const scoredMoves = getAvailableMoves(board).map((move) => {
        const nextBoard = placeMark(board, move, BOT_MARK);
        return { move, score: minimax(nextBoard, getOpponent(BOT_MARK)) };
    });

    return scoredMoves.reduce((best, each) =>
        each.score > best.score ? each : best,
    ).move;
};

module.exports = { getBestMove };
