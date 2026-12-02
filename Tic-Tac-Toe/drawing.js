const r = require("raylib");

const drawVerticalLine = function (lineIndex, cell, boardArea) {
    const x = boardArea.x + lineIndex * cell.width;

    const startPosition = { x, y: boardArea.y };
    const endPosition = {
        x,
        y: boardArea.y + boardArea.height,
    };

    r.DrawLineEx(startPosition, endPosition, 10, r.WHITE);
};

const drawHorizontalLine = function (lineIndex, cell, boardArea) {
    const y = boardArea.y + lineIndex * cell.height;

    const startPosition = { x: boardArea.x, y };
    const endPosition = {
        x: boardArea.x + boardArea.width,
        y,
    };

    r.DrawLineEx(startPosition, endPosition, 10, r.WHITE);
};

const drawGrid = function (lineIndex, cell, boardArea) {
    drawHorizontalLine(lineIndex, cell, boardArea);
    drawVerticalLine(lineIndex, cell, boardArea);
};

const drawGrids = function (boardSize, cell, boardArea) {
    for (let lineIndex = 0; lineIndex <= boardSize; lineIndex++) {
        drawGrid(lineIndex, cell, boardArea);
    }
};

const calculateTextPosition = function (index, size, offset) {
    return index * size + size / 2 - offset;
};

const drawMark = function (board, cell, boardArea, row, column) {
    if (board[row][column] === "") {
        return;
    }

    const centerX = boardArea.x + calculateTextPosition(column, cell.width, 45);
    const centerY = boardArea.y + calculateTextPosition(row, cell.height, 70);

    r.DrawText(`${board[row][column]}`, centerX, centerY, 150, r.WHITE);
};

const drawBoardMarks = function (boardSize, cell, boardArea, board) {
    for (let row = 0; row < boardSize; row++) {
        for (let column = 0; column < boardSize; column++) {
            drawMark(board, cell, boardArea, row, column);
        }
    }
};

const drawGameStatus = function (game) {
    let message;
    let color = r.WHITE;

    const currentPlayer = game.currentPlayer === "X" ? "human" : "Bot";
    const prevPlayer = game.prevPlayer === "X" ? "human" : "Bot";

    if (game.over) {
        message = `${prevPlayer} Wins!`;
        color = r.GREEN;
    } else if (game.tie) {
        message = "It's a Draw!";
        color = r.YELLOW;
    } else {
        message = `${currentPlayer}'s Turn`;
    }

    r.DrawText(message, 200, 30, 40, color);
};

const drawResetText = function () {
    r.DrawText("PRESS 'R' TO RESTART", 150, 680, 22, r.WHITE);
};

module.exports = {
    drawBoardMarks,
    drawGameStatus,
    drawGrids,
    drawResetText,
};
