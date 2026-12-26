const render = require("./render");

const run = (game) => {
    while (render.running()) {
        render.update(game);
        render.draw(game);
    }
};

const main = () => {
    const game = render.setup();
    run(game);
    render.teardown(game);
};

main();
