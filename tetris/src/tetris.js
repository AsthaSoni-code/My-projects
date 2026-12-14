const r = require("raylib");

const setup = () => {
  const grid = { row: 3, column: 3, size: 15 };

  const screen = { width: 600, height: 600, fps: 2 };

  r.SetTraceLogLevel(r.LOG_NONE);

  r.InitWindow(screen.width, screen.height, "falling sand");
  r.SetTargetFPS(screen.fps);

  return { grid, screen };
};

const update = (world) => {
  // change the state/
};

const matrics = (grid) => {
  const { row, column } = grid;
  const array = [];

  for (let i = 0; i < row; i++) {
    let nestedArray = [];
    for (let j = 0; j < column; j++) {
      nestedArray.push(0);
    }
    array.push(nestedArray);
    nestedArray = [];
  }
  return array;
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  const matric = matrics({ row: 3, column: 3 });

  r.DrawText(`${matric}`, 10, 10, 30, r.BLACK);

  r.EndDrawing();
};

const running = () => {
  return !r.WindowShouldClose();
};

const teardown = () => {
  r.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
