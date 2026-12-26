const sketch = require("./sketch");

const run = function (world) {
    while (sketch.running()) {
        sketch.update(world);
        sketch.draw(world);
    }
};

const main = function () {
    const world = sketch.setup();
    run(world);
    sketch.teardown();
};

main();
