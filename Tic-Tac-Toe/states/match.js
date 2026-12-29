const {
    BOT_DELAY,
    WRONG_MOVE_TIME,
    SHAKE_SPEED,
    SHAKE_DISTANCE,
    BUTTONS,
    STATES,
} = require("../config");

const { getBoard, getOpponent } = require("../board");
const { getResult } = require("../win_checker");
const { getBestMove } = require("../bot");
const { getClickedCell, isClicked } = require("../input");
const { drawMatch } = require("../drawing");
const r = require("raylib");

const getMatch = (sounds) => {
    const board = getBoard();
    const cells = board.cells;

    let players;
    let currentMark;
    let botTimer;

    const move = {
        isWrong: false,
        row: 0,
        column: 0,
        timeLeft: 0,
        shakeX: 0,
    };

    const resetMatch = () => {
        board.reset();

        currentMark = "X";
        botTimer = 0;

        move.isWrong = false;
        move.timeLeft = 0;
        move.shakeX = 0;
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
        move.isWrong = true;
        move.row = cell.row;
        move.column = cell.column;
        move.timeLeft = WRONG_MOVE_TIME;
        move.shakeX = 0;

        sounds.play("error");
    };

    const updateMoveError = (dt) => {
        if (!move.isWrong) return;

        move.timeLeft -= dt;

        if (move.timeLeft <= 0) {
            move.isWrong = false;
            move.shakeX = 0;
            return;
        }

        move.shakeX = Math.sin(move.timeLeft * SHAKE_SPEED) * SHAKE_DISTANCE;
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

    const update = (dt, changeState) => {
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
            wrongMove: move,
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
