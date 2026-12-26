const sketch = require("./sketch");

const loop = function (world) {
    while (sketch.running()) {
        sketch.update(world);
        sketch.draw(world);
        world.cf++;
    }
};

const main = function () {
    const world = sketch.setup();
    world.cf = 0;
    loop(world);
    sketch.teardown();
};

main();
