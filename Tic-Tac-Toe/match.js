const { BOT_DELAY, WRONG_MOVE_TIME } = require("./config");
const board = require("./board");
const { getResult } = require("./win_checker");
const { getBestMove } = require("./bot");
const { getClickedCell } = require("./input");
const { drawMatch } = require("./drawing");

const getMatch = (players, sounds) => {
    let cells;
    let currentMark;
    let botTimer;
    const wrongMove = {};

    const restart = () => {
        cells = board.createBoard();
        currentMark = "X";
        botTimer = 0;
        wrongMove.isWrongMove = false;
    };

    const playResultSound = () => {
        const { isOver, winner } = getResult(cells);

        if (!isOver) {
            sounds.play("move");
            return;
        }

        sounds.play(winner ? "win" : "draw");
    };

    const makeMove = (move) => {
        cells = board.placeMark(cells, move, currentMark);
        currentMark = board.getOpponent(currentMark);
        botTimer = 0;
        playResultSound();
    };

    const rejectMove = (cell) => {
        wrongMove.isWrongMove = true;
        wrongMove.row = cell.row;
        wrongMove.column = cell.column;
        wrongMove.timeLeft = WRONG_MOVE_TIME;
        sounds.play("error");
    };

    const updateWrongMove = (dt) => {
        if (!wrongMove) return;

        wrongMove.timeLeft = wrongMove.timeLeft - dt;

        if (wrongMove.timeLeft <= 0) {
            wrongMove.isWrongMove = false;
        }
    };

    const updateBot = (dt) => {
        botTimer = botTimer + dt;

        if (botTimer >= BOT_DELAY) {
            makeMove(getBestMove(cells));
        }
    };

    const updateHuman = () => {
        const cell = getClickedCell();

        if (!cell) return;

        if (!board.isCellAvailable(cells, cell)) {
            rejectMove(cell);
            return;
        }

        makeMove(cell);
    };

    restart();

    return {
        restart,

        update: (dt) => {
            updateWrongMove(dt);

            if (getResult(cells).isOver) return;

            if (players[currentMark].isBot) {
                updateBot(dt);
                return;
            }

            updateHuman();
        },

        draw: () => {
            const result = getResult(cells);
            drawMatch({ cells, currentMark, players, result, wrongMove });
        },
    };
};

module.exports = { getMatch };
