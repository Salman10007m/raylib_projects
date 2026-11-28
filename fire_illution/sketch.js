const r = require("raylib");

const running = function () {
    return !r.WindowShouldClose();
};

const createParticle = function (position, velocity, color, lifetime) {
    return { position, velocity, color, lifetime };
};

const getRandomValue = function (min, max) {
    return Math.random() * (max - min) + min;
};

const getRandomVelocity = function () {
    const angle = getRandomValue(0, Math.PI * 2);
    const speed = getRandomValue(100, 300);

    const x = speed * Math.cos(angle);
    const y = speed * Math.sin(angle);

    return { x, y };
};

const createParticles = function (particles, noOfParticle, lifetime) {
    for (let i = 0; i < noOfParticle; i++) {
        particles.push(
            createParticle(
                r.GetMousePosition(),
                getRandomVelocity(),
                { r: 255, g: 255, b: 0, a: 255 },
                lifetime,
            ),
        );
    }
};

const handleMouseInput = function (world) {
    const { particles, initialLifetime, noOfParticle } = world;
    createParticles(particles, noOfParticle, initialLifetime);
};

const setup = function () {
    const screen = { width: 1000, height: 1000, title: "Particel Field" };
    const particles = [];
    const initialRadius = 5;
    const initialLifetime = 5;
    const noOfParticle = 50;

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.width, screen.height, screen.title);
    r.SetTargetFPS(60);

    return { screen, particles, initialRadius, initialLifetime, noOfParticle };
};

function updatePosition(particle, dt) {
    particle.position.x += particle.velocity.x * dt;
    particle.position.y += particle.velocity.y * dt;
}

const updateLifetime = function (particle, dt) {
    particle.lifetime -= dt;
};

const removeDeadParticles = function (particles) {
    const newParticles = [];
    for (const particle of particles) {
        if (particle.lifetime > 0) {
            newParticles.push(particle);
        }
    }
    return newParticles;
};

const updateColor = function (particle, initialLifetime) {
    particle.color.g = Math.floor((255 * particle.lifetime) / initialLifetime);
};

const updateParticles = function (particles, dt, initialLifetime) {
    for (const particle of particles) {
        updatePosition(particle, dt);
        updateLifetime(particle, dt);
        updateColor(particle, initialLifetime);
    }
    return removeDeadParticles(particles);
};

const update = function (world) {
    handleMouseInput(world);
    const dt = r.GetFrameTime();

    world.particles = updateParticles(
        world.particles,
        dt,
        world.initialLifetime,
    );
};

const drawParticle = function (particle, radius) {
    r.DrawCircleV(particle.position, radius, particle.color);
};

const drawParticles = function (particles, initialLifetime, initialRadius) {
    for (const particle of particles) {
        const radius = initialRadius * (particle.lifetime / initialLifetime);
        drawParticle(particle, radius);
    }
};

const draw = function (world) {
    const { particles, initialLifetime, initialRadius } = world;

    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    drawParticles(particles, initialLifetime, initialRadius);

    r.EndDrawing();
};

const teardown = function () {
    r.CloseWindow();
};

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};
