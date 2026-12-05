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
};

const draw = (world) => {
  r.BeginDrawing();

  r.ClearBackground({ r: 253, g: 244, b: 205, a: 100 });
  r.DrawRectangle(700, 50, 80, 80, r.BLUE);
  r.DrawRectangle(700, 50, 80, 80, r.RED);
  r.DrawRectangle(700, 50, 80, 80, r.GREEN);
  r.DrawRectangle(700, 50, 80, 80, r.BLUE);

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
