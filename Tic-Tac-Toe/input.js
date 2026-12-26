const r = require("raylib");
const { BOARD_AREA, CELL_SIZE, MAX_NAME_LENGTH } = require("./config");

const isClicked = (area) =>
    r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT) &&
    r.CheckCollisionPointRec(r.GetMousePosition(), area);

const getClickedCell = () => {
    if (!isClicked(BOARD_AREA)) return;

    const { x, y } = r.GetMousePosition();

    return {
        row: Math.floor((y - BOARD_AREA.y) / CELL_SIZE),
        column: Math.floor((x - BOARD_AREA.x) / CELL_SIZE),
    };
};

const readName = (name) => {
    let typed = name;
    ("s");
    let code = r.GetCharPressed();

    while (code > 0) {
        if (code >= 32 && code <= 126) {
            typed = typed + String.fromCharCode(code);
        }

        code = r.GetCharPressed();
    }

    if (r.IsKeyPressed(r.KEY_BACKSPACE)) {
        typed = typed.slice(0, -1);
    }

    return typed.slice(0, MAX_NAME_LENGTH);
};

module.exports = { isClicked, getClickedCell, readName };
