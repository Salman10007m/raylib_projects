const { getAvailableMoves } = require("./board");
const { checkGameOver, checkTie } = require("./win_checker");

function evaluateBoard(board, player) {
    const game = {
        board: board,
        prevPlayer: player,
        size: 3,
        over: false,
        tie: false,
    };

    checkGameOver(game);
    checkTie(game);

    if (game.over) {
        return player === "O" ? 10 : -10;
    }
    if (game.tie) {
        return 0;
    }

    return -1;
}

function minimax(board, isMaximizing) {
    const previousPlayer = isMaximizing ? "X" : "O";
    const result = evaluateBoard(board, previousPlayer);

    if (result !== -1) {
        return result;
    }

    const availableMoves = getAvailableMoves(board);

    if (isMaximizing) {
        let maxScore = -Infinity;

        for (const move of availableMoves) {
            board[move.row][move.column] = "O";

            const score = minimax(board, false);

            board[move.row][move.column] = "";

            maxScore = Math.max(maxScore, score);
        }

        return maxScore;
    } else {
        let minScore = Infinity;

        for (const move of availableMoves) {
            board[move.row][move.column] = "X";

            const score = minimax(board, true);

            board[move.row][move.column] = "";

            minScore = Math.min(minScore, score);
        }

        return minScore;
    }
}

function getBestMove(board) {
    let bestScore = -Infinity;
    let bestMove;

    const availableMoves = getAvailableMoves(board);

    for (const move of availableMoves) {
        board[move.row][move.column] = "O";

        const score = minimax(board, false);

        board[move.row][move.column] = "";

        if (score > bestScore) {
            bestScore = score;
            bestMove = move;
        }
    }

    return bestMove;
}

module.exports = { getBestMove };
