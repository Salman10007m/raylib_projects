const { BOT_DELAY } = require("./config");
const board = require("./board");
const { getResult } = require("./win_checker");
const { getBestMove } = require("./bot");
const { getClickedCell } = require("./input");
const { drawMatch } = require("./drawing");

const getMatch = (players, sounds) => {
    let cells;
    let currentMark;
    let botTimer;

    const restart = () => {
        cells = board.createBoard();
        currentMark = "X";
        botTimer = 0;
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
            sounds.play("error");
            return;
        }

        makeMove(cell);
    };

    restart();

    return {
        restart,

        update: (dt) => {
            if (getResult(cells).isOver) return;

            if (players[currentMark].isBot) {
                updateBot(dt);
                return;
            }

            updateHuman();
        },

        draw: () => {
            const result = getResult(cells);
            drawMatch({ cells, currentMark, players, result });
        },
    };
};

module.exports = { getMatch };
