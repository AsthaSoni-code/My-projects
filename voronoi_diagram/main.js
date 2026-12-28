const r = require("raylib");
const { getSeedPoints } = require("./src/seeds.js");
const { getMinDistance } = require("./src/utilities.js");

const setup = () => {
  const screen = { width: 1100, height: 800, fps: 60 };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, "voronoi");
  r.SetTargetFPS(screen.fps);

  const colors = [
    { r: 255, g: 173, b: 173, a: 255 },
    { r: 255, g: 214, b: 165, a: 255 },
    { r: 253, g: 255, b: 182, a: 255 },
    { r: 202, g: 255, b: 191, a: 255 },
    { r: 155, g: 246, b: 255, a: 255 },
    { r: 160, g: 196, b: 255, a: 255 },
    { r: 189, g: 178, b: 255, a: 255 },
    { r: 255, g: 198, b: 255, a: 255 },
    { r: 241, g: 192, b: 232, a: 255 },
    { r: 208, g: 244, b: 222, a: 255 },
  ];

  const seeds = getSeedPoints(screen, colors);

  const pixelSize = 1;

  return { screen, seeds, pixelSize, colors };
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

      // r.DrawCircle(column, row, 5, nearestSeed.color);
      r.DrawRectangle(column, row, pixelSize, pixelSize, nearestSeed.color);
    }
  }
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  drawPixels(world.screen, world.pixelSize, world.seeds);
  drawSeeds(world.seeds);

  r.EndDrawing();
};

const loop = (world) => {
  while (!r.WindowShouldClose()) {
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
