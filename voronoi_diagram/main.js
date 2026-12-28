const r = require("raylib");
const { getSeedPoints, seedColours } = require("./src/seeds.js");
const { getMinDistance, isInBoundary } = require("./src/utilities.js");

const setup = () => {
  const screen = { width: 1100, height: 800, fps: 60 };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, "voronoi");
  r.SetTargetFPS(screen.fps);

  const colors = seedColours();

  const seedConfig = { pixelSize: 1, numOfSeed: 30 };

  const seeds = getSeedPoints(screen, colors, seedConfig.numOfSeed);

  return { screen, seeds, seedConfig, colors };
};

const drawSeeds = (seeds) => {
  for (const seed of seeds) {
    r.DrawCircle(seed.x, seed.y, 5, r.BLACK);
  }
};

const drawPixels = (screen, pixelSize, seeds) => {
  for (let column = 0; column < screen.width; column += pixelSize) {
    for (let row = 0; row < screen.height; row += pixelSize) {
      const nearestSeed = getMinDistance(row, column, seeds);

      r.DrawRectangle(column, row, pixelSize, pixelSize, nearestSeed.color);
    }
  }
};

const update = (world) => {
  world.seeds.forEach((seed) => {
    if (isInBoundary(seed.x, world.screen.width)) {
      seed.speed = -seed.speed;
    }
    seed.x += seed.speed;
  });
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  drawPixels(world.screen, world.seedConfig.pixelSize, world.seeds);
  drawSeeds(world.seeds);

  r.EndDrawing();
};

const loop = (world) => {
  while (!r.WindowShouldClose()) {
    update(world);
    draw(world);
  }
};

const teardown = () => {
  r.CloseWindow();
};

const main = () => {
  const world = setup();
  loop(world);
  teardown();
};

main();
