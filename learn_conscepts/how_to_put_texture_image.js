const r = require("raylib");

const setup = () => {
  const screen = {
    width: 800,
    height: 440,
    fps: 60,
  };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, "Puzzle");
  r.SetTargetFPS(screen.fps);

  // const bird = r.LoadTexture("./image.png");
  // const apple = r.LoadTexture("./apple.png");

  return { bird, apple };
};

const draw = (world) => {
  r.BeginDrawing();

  r.ClearBackground({ r: 253, g: 244, b: 205, a: 100 });
  r.DrawRectangle(100, 100, 200, 200, r.BLUE);
  r.DrawTextureEx(world.bird, { x: 30, y: 10 }, 30, 0.09, r.WHITE);
  r.DrawTextureEx(world.apple, { x: 200, y: 10 }, 0, 0.09, r.WHITE);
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
