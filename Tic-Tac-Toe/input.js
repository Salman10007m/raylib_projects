const { GetMousePosition } = require("raylib");
const { isCellAvailable } = require("./board");
const { placeMark } = require("./game");
const { getBestMove } = require("./bot");

const getCellFromMouse = function (mousePosition, cell, boardArea) {
    const x = mousePosition.x - boardArea.x;
    const y = mousePosition.y - boardArea.y;

    const column = Math.floor(x / cell.width);
    const row = Math.floor(y / cell.height);

    return [row, column];
};

const handlePlayerMove = function (world) {
    const { game, cell, boardArea } = world;
    const { board, size: boardSize } = game;
    const mousePosition = GetMousePosition();

    const [row, column] = getCellFromMouse(mousePosition, cell, boardArea);

    if (isCellAvailable(row, column, boardSize, board)) {
        placeMark(game, row, column);
        return true;
    }
    return false;
};

const handleBotMove = function (game) {
    const botMove = getBestMove(game.board);

    if (botMove) {
        placeMark(game, botMove.row, botMove.column);
    }
};

module.exports = { handlePlayerMove, handleBotMove };
