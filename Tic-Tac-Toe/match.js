const board = require("./board");
const { getResult } = require("./win_checker");
const { getBestMove } = require("./bot");
const { getClickedCell } = require("./input");
const { drawMatch } = require("./drawing");

const BOT_DELAY = 0.6;

const getMatch = () => {
    let cells;
    let currentMark;
    let botTimer;

    const restart = () => {
        cells = board.createBoard();
        currentMark = "X";
        botTimer = 0;
    };

    const makeMove = (move) => {
        cells = board.placeMark(cells, move, currentMark);
        currentMark = board.getOpponent(currentMark);
        botTimer = 0;
    };

    const updateBot = (dt) => {
        botTimer = botTimer + dt;

        if (botTimer >= BOT_DELAY) {
            makeMove(getBestMove(cells));
        }
    };

    const updateHuman = () => {
        const cell = getClickedCell();

        if (cell && board.isCellAvailable(cells, cell)) {
            makeMove(cell);
        }
    };

    restart();
    return {
        restart,
        update: (dt) => {
            if (getResult(cells).isOver) return;

            if (currentMark === "O") {
                updateBot(dt);
                return;
            }

            updateHuman();
        },

        draw: () => {
            drawMatch({ cells, currentMark, result: getResult(cells) });
        },
    };
};

module.exports = { getMatch };
