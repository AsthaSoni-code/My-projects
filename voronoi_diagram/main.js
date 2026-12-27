const r = require("raylib");

const setup = () => {
  const screen = { width: 1100, height: 800, fps: 60 };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, "voronoi");
  r.SetTargetFPS(screen.fps);

  const colors = [r.SKYBLUE, r.PINK, r.GOLD, r.MAROON, r.BLUE, r.ORANGE];
  const seeds = getSeedPoints(screen, colors);

  console.log(seeds);

  const pixelSize = 1;

  return { screen, seeds, pixelSize, colors };
};

const euclideanDistance = (x1, y1, x2, y2) => {
  return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
};

const getSeedPoints = (screen, colors) => {
  const numOfSeed = 15;
  const seed = [];
  for (let i = 0; i < numOfSeed; i++) {
    seed.push({
      x: r.GetRandomValue(0, screen.width),
      y: r.GetRandomValue(0, screen.height),
      color: colors[r.GetRandomValue(0, colors.length - 1)],
    });
  }

  return seed;
};

const drawRandomPoints = (seeds) => {
  for (const seed of seeds) {
    r.DrawCircle(seed.x, seed.y, 5, r.BLACK);
  }
};

const getMinDistance = (row, column, seeds) => {
  let min = Infinity;
  let nearestSeed = seeds[0];
  for (const seed of seeds) {
    if (min > euclideanDistance(column, row, seed.x, seed.y)) {
      min = euclideanDistance(column, row, seed.x, seed.y);
      nearestSeed = seed;
    }
  }
  return nearestSeed;
};

const drawPixels = (screen, pixelSize, seeds) => {
  for (let column = 0; column < screen.width; column += pixelSize) {
    for (let row = 0; row < screen.height; row += pixelSize) {
      const nearestSeed = getMinDistance(row, column, seeds);

      r.DrawRectangle(column, row, pixelSize, pixelSize, nearestSeed.color);
    }
  }
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  drawPixels(world.screen, world.pixelSize, world.seeds);
  drawRandomPoints(world.seeds);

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
