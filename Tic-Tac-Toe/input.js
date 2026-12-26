const r = require("raylib");

const BOARD_AREA = { x: 30, y: 100 };
const CELL_SIZE = 180;

const getClickedCell = () => {
    if (!r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) return;

    const { x, y } = r.GetMousePosition();

    return {
        row: Math.floor((y - BOARD_AREA.y) / CELL_SIZE),
        column: Math.floor((x - BOARD_AREA.x) / CELL_SIZE),
    };
};

module.exports = { getClickedCell };
