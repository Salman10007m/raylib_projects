const r = require("raylib");
const config = require("./config");

const { SCREEN, COLORS, BUTTONS, NAME_FIELDS } = config;
const { BOARD_AREA, CELL_SIZE, BOT_NAME } = config;

const CENTER_X = SCREEN.width / 2;
const CROSS = "X";
const CIRCLE = "O";

const drawCenteredText = (text, centerX, y, size, color) => {
    const x = Math.round(centerX - r.MeasureText(text, size) / 2);
    r.DrawText(text, x, y, size, color);
};

const drawPanel = (rect, color) => {
    r.DrawRectangleRounded(rect, 0.2, 8, color);
};

const drawBorderedPanel = (rect, borderColor) => {
    const border = {
        x: rect.x - 3,
        y: rect.y - 3,
        width: rect.width + 6,
        height: rect.height + 6,
    };

    drawPanel(border, borderColor);
    drawPanel(rect, COLORS.panel);
};

const drawButton = (rect, label, borderColor) => {
    const size = 22;
    const centerY = rect.y + (rect.height - size) / 2;
    const centerX = rect.x + rect.width / 2;

    drawBorderedPanel(rect, borderColor);
    drawCenteredText(label, centerX, centerY, size, COLORS.text);
};

const drawBackground = () => {
    r.DrawRectangleGradientV(
        0,
        0,
        SCREEN.width,
        SCREEN.height,
        COLORS.backgroundTop,
        COLORS.backgroundBottom,
    );
};

const drawCross = (size, { x, y }, color) => {
    const half = size / 2;
    const thickness = size / 6;

    r.DrawLineEx(
        { x: x - half, y: y - half },
        { x: x + half, y: y + half },
        thickness,
        color,
    );

    r.DrawLineEx(
        { x: x + half, y: y - half },
        { x: x - half, y: y + half },
        thickness,
        color,
    );
};

const drawRing = (size, center, color) => {
    const radius = size * 0.6;
    const inner = radius - size / 6;

    r.DrawRing(center, inner, radius, 0, 360, 50, color);
};

const drawMark = (mark, center, size) => {
    if (mark === CROSS) {
        drawCross(size, center, COLORS.x);
    }

    if (mark === CIRCLE) {
        drawRing(size, center, COLORS.o);
    }
};

const drawTitle = (subtitle) => {
    drawCenteredText("TIC-TAC-TOE", CENTER_X, 90, 56, COLORS.text);
    drawCenteredText(subtitle, CENTER_X, 165, 22, COLORS.subText);
};

const drawMainMenu = () => {
    drawBackground();
    drawTitle("Three in a row wins");

    drawMark(CROSS, { x: 230, y: 270 }, 80);
    drawMark(CIRCLE, { x: 370, y: 270 }, 80);

    drawButton(BUTTONS.onePlayer, "One Player", COLORS.x);
    drawButton(BUTTONS.twoPlayers, "Two Players", COLORS.o);
};

const drawNameField = (name, index, isActive) => {
    const field = NAME_FIELDS[index];
    const label = index === 0 ? "Player 1 name (X)" : "Player 2 name (O)";
    const cursor = isActive ? "_" : "";
    const borderColor = isActive ? COLORS.highlight : COLORS.gridLine;

    r.DrawText(label, field.x, field.y - 30, 20, COLORS.subText);
    drawBorderedPanel(field, borderColor);
    r.DrawText(`${name}${cursor}`, field.x + 18, field.y + 17, 26, COLORS.text);
};

const drawNameFields = (names, activeField) => {
    names.forEach((name, index) => {
        const isActive = index === activeField;
        drawNameField(name, index, isActive);
    });
};

const drawPlayerSetup = (names, activeField) => {
    const subtitle =
        names.length === 1 ? `You against ${BOT_NAME}` : "Two players";

    drawBackground();
    drawTitle(subtitle);
    drawNameFields(names, activeField);

    drawButton(BUTTONS.start, "Start Game", COLORS.highlight);
    drawButton(BUTTONS.back, "Back", COLORS.gridLine);
};

const getCellCenter = (row, column) => ({
    x: BOARD_AREA.x + column * CELL_SIZE + CELL_SIZE / 2,
    y: BOARD_AREA.y + row * CELL_SIZE + CELL_SIZE / 2,
});

const getMoveOffset = (row, column, move) => {
    const isWrongCell = move.row === row && move.column === column;

    return isWrongCell ? move.shakeX : 0;
};

const drawPlayerCard = (player, mark, x, isActive) => {
    const area = { x, y: 20, width: 260, height: 70 };
    const markColor = mark === CROSS ? COLORS.x : COLORS.o;
    const borderColor = isActive ? markColor : COLORS.panel;

    drawBorderedPanel(area, borderColor);
    drawMark(mark, { x: x + 34, y: 55 }, 28);

    r.DrawText(player.name, x + 66, 44, 22, COLORS.text);
};

const getStatus = ({ currentMark, players, result }) => {
    if (result.winner) {
        return `${players[result.winner].name} (${result.winner}) wins!`;
    }

    if (result.isOver) return "It's a draw!";

    const { name, isBot } = players[currentMark];

    return isBot ? `${name} is thinking...` : `${name}'s turn (${currentMark})`;
};

const drawStatus = (match) => {
    const rect = { x: 30, y: 108, width: 540, height: 46 };
    const { isOver } = match.result;
    const color = isOver ? COLORS.darkText : COLORS.text;

    if (isOver) {
        drawPanel(rect, COLORS.highlight);
    }

    drawCenteredText(getStatus(match), CENTER_X, 118, 26, color);
};

const drawGrid = () => {
    drawPanel(BOARD_AREA, COLORS.panel);

    for (let index = 1; index < 3; index++) {
        const x = BOARD_AREA.x + index * CELL_SIZE;
        const y = BOARD_AREA.y + index * CELL_SIZE;
        const padding = 20;
        const thickness = 6;

        const top = { x, y: BOARD_AREA.y + padding };
        const bottom = {
            x,
            y: BOARD_AREA.y + BOARD_AREA.height - padding,
        };

        const left = { x: BOARD_AREA.x + padding, y };
        const right = {
            x: BOARD_AREA.x + BOARD_AREA.width - padding,
            y,
        };

        r.DrawLineEx(top, bottom, thickness, COLORS.gridLine);
        r.DrawLineEx(left, right, thickness, COLORS.gridLine);
    }
};

const drawWinningCells = (line) => {
    line.forEach(([row, column]) => {
        const { x, y } = getCellCenter(row, column);
        const sizeOffset = 20;
        const size = CELL_SIZE - sizeOffset;

        const rect = {
            x: x - size / 2,
            y: y - size / 2,
            width: size,
            height: size,
        };

        drawPanel(rect, COLORS.highlightFill);
    });
};

const drawWrongCell = (move) => {
    if (!move.isWrong) return;

    const { x, y } = getCellCenter(move.row, move.column);
    const sizeOffset = 20;
    const size = CELL_SIZE - sizeOffset;

    const rect = {
        x: x + move.shakeX - size / 2,
        y: y - size / 2,
        width: size,
        height: size,
    };

    drawPanel(rect, COLORS.wrong);
};

const drawMarks = (cells, move) => {
    cells.forEach((marks, row) => {
        marks.forEach((mark, column) => {
            const center = getCellCenter(row, column);
            const offset = getMoveOffset(row, column, move);

            drawMark(mark, { x: center.x + offset, y: center.y }, 90);
        });
    });
};

const drawMatch = (match) => {
    const { cells, currentMark, players, result, wrongMove } = match;

    const isTurn = (mark) => !result.isOver && mark === currentMark;

    drawBackground();

    drawPlayerCard(players.X, CROSS, 30, isTurn(CROSS));
    drawPlayerCard(players.O, CIRCLE, 310, isTurn(CIRCLE));

    drawStatus(match);
    drawGrid();
    drawWinningCells(result.line);
    drawWrongCell(wrongMove);
    drawMarks(cells, wrongMove);

    drawButton(BUTTONS.restart, "Restart (R)", COLORS.gridLine);
    drawButton(BUTTONS.menu, "Main Menu (M)", COLORS.gridLine);
};

module.exports = {
    drawMainMenu,
    drawPlayerSetup,
    drawMatch,
};
