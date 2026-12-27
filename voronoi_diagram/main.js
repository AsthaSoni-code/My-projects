const r = require("raylib");

const setup = () => {
  const screen = { width: 1100, height: 800, fps: 60 };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, "rug game");
  r.SetTargetFPS(screen.fps);

  const seeds = getSeedPoints(screen);

  return { screen, seeds };
};

const getSeedPoints = (screen) => {
  const numOfSeed = 10;
  const seed = [];
  for (let i = 0; i < numOfSeed; i++) {
    seed.push({
      x: r.GetRandomValue(0, screen.width),
      y: r.GetRandomValue(0, screen.height),
      color: r.WHITE,
    });
  }

  return seed;
};

const drawRandomPoints = (seeds) => {
  for (const seed of seeds) {
    r.DrawCircle(seed.x, seed.y, 5, seed.color);
  }
};

const drawPixels = (screen) => {
  const pixelSize = 5;

  for (let i = 0; i < screen.width / pixelSize; i++) {
    for (let j = 0; j < screen.height / pixelSize; j++) {
      r.DrawRectangle(
        i * pixelSize,
        j * pixelSize,
        pixelSize,
        pixelSize,
        r.BLACK,
      );
    }
  }
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  drawPixels(world.screen);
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
