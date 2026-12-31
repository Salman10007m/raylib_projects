const {
    BOT_DELAY,
    WRONG_MOVE_TIME,
    SHAKE_SPEED,
    SHAKE_DISTANCE,
    BUTTONS,
    STATES,
} = require("../config");

const r = require("raylib");
const { getBoard, getOpponent } = require("../board");
const { getResult } = require("../win_checker");
const { getBestMove } = require("../bot");
const { getClickedCell, isClicked } = require("../input");
const { drawMatch } = require("../drawing");

const getMatch = (sounds) => {
    const board = getBoard();
    const cells = board.cells;

    let players;
    let currentMark;
    let botTimer;

    const wrongMove = {
        isWrong: false,
        row: 0,
        column: 0,
        shakeTimer: 0,
        shakeX: 0,
    };

    const resetMatch = () => {
        board.reset();

        currentMark = "X";
        botTimer = 0;
    };

    const playMoveSound = () => {
        const { isOver, winner } = getResult(cells);

        if (!isOver) {
            sounds.play("move");
            return;
        }

        sounds.play(winner ? "win" : "draw");
    };

    const placeMove = (cell) => {
        board.placeMark(cell, currentMark);

        currentMark = getOpponent(currentMark);
        botTimer = 0;

        playMoveSound();
    };

    const handleInvalidMove = (cell) => {
        wrongMove.isWrong = true;
        wrongMove.row = cell.row;
        wrongMove.column = cell.column;
        wrongMove.shakeTimer = WRONG_MOVE_TIME;
        wrongMove.shakeX = 0;

        sounds.play("error");
    };

    const resetWrongMove = (wrongMove) => {
        wrongMove.isWrong = false;
        wrongMove.shakeX = 0;
    };

    const updateMoveError = (dt) => {
        if (!wrongMove.isWrong) return;

        wrongMove.shakeTimer -= dt;

        if (wrongMove.shakeTimer <= 0) {
            resetWrongMove(wrongMove);
            return;
        }

        wrongMove.shakeX =
            Math.sin(wrongMove.shakeTimer * SHAKE_SPEED) * SHAKE_DISTANCE;
    };

    const updateBotTurn = (dt) => {
        botTimer += dt;

        if (botTimer >= BOT_DELAY) {
            placeMove(getBestMove(cells));
        }
    };

    const updateHumanTurn = () => {
        const cell = getClickedCell();

        if (!cell) return;

        if (!board.isCellAvailable(cell)) {
            handleInvalidMove(cell);
            return;
        }

        placeMove(cell);
    };

    const update = (changeState, dt) => {
        updateMoveError(dt);

        if (r.IsKeyPressed(r.KEY_M) || isClicked(BUTTONS.menu)) {
            changeState(STATES.MAIN_MENU);
            return;
        }

        if (r.IsKeyPressed(r.KEY_R) || isClicked(BUTTONS.restart)) {
            resetMatch();
            return;
        }

        if (getResult(cells).isOver) return;

        if (players[currentMark].isBot) {
            updateBotTurn(dt);
            return;
        }

        updateHumanTurn();
    };

    const draw = () => {
        const result = getResult(cells);

        drawMatch({
            cells,
            currentMark,
            players,
            result,
            wrongMove,
        });
    };

    const init = (data) => {
        if (data) {
            players = data;
        }

        resetMatch();
    };

    return {
        init,
        update,
        draw,
    };
};

module.exports = { getMatch };
