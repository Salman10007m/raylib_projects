const color = (red, green, blue, alpha = 255) => ({
    r: red,
    g: green,
    b: blue,
    a: alpha,
});

const SCREEN = { width: 600, height: 800, title: "Tic-Tac-Toe", fps: 60 };
const CELL_SIZE = 180;
const BOARD_AREA = { x: 30, y: 170, width: 540, height: 540 };
const BOT_DELAY = 0.6;
const WRONG_MOVE_TIME = 0.4;
const BOT_NAME = "COMPUTER";
const MAX_NAME_LENGTH = 12;
const SHAKE_SPEED = 60;
const SHAKE_DISTANCE = 9;

const STATES = {
    MAIN_MENU: "MAIN_MENU",
    PLAYER_SETUP: "PLAYER_SETUP",
    MATCH: "MATCH",
};

const COLORS = {
    backgroundTop: color(28, 34, 66),
    backgroundBottom: color(12, 15, 32),
    panel: color(38, 46, 84),
    gridLine: color(74, 86, 140),
    text: color(238, 240, 255),
    subText: color(150, 160, 200),
    x: color(255, 107, 107),
    o: color(56, 209, 190),
    highlight: color(255, 196, 77),
    highlightFill: color(255, 196, 77, 50),
    darkText: color(20, 24, 48),
    wrong: color(140, 24, 44),
};

const BUTTONS = {
    onePlayer: { x: 150, y: 370, width: 300, height: 70 },
    twoPlayers: { x: 150, y: 460, width: 300, height: 70 },
    start: { x: 150, y: 530, width: 300, height: 64 },
    back: { x: 225, y: 615, width: 150, height: 46 },
    restart: { x: 30, y: 724, width: 260, height: 42 },
    menu: { x: 310, y: 724, width: 260, height: 42 },
};

const NAME_FIELDS = [
    { x: 120, y: 260, width: 360, height: 60 },
    { x: 120, y: 390, width: 360, height: 60 },
];

module.exports = {
    SCREEN,
    CELL_SIZE,
    BOARD_AREA,
    BOT_DELAY,
    WRONG_MOVE_TIME,
    BOT_NAME,
    MAX_NAME_LENGTH,
    COLORS,
    BUTTONS,
    NAME_FIELDS,
    SHAKE_DISTANCE,
    SHAKE_SPEED,
    STATES,
};
