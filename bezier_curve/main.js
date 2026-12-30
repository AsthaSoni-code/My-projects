const r = require("raylib");

const setup = () => {
  const screen = { width: 700, height: 600, fps: 60 };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, "rug game");
  r.SetTargetFPS(screen.fps);

  const line = { start: { x: 200, y: 200 }, end: { x: 370, y: 400 } };

  const pointX = getPoints(line.start.x, line.end.x, 20, 1);
  const pointY = getPoints(line.start.y, line.end.y, 20, 1);

  return { line, pointX, pointY };
};

const lerp = (a, b, t) => {
  t = Math.min(1, Math.max(0, t));
  return a + (b - a) * t;
};

const getPoints = (start, end, n, t) => {
  const parts = t / n;
  const points = [];

  for (let i = 0; i < t; i += parts) {
    points.push(lerp(start, end, i));
  }
  return points;
};

const drawPoint = (pointX, pointY) => {
  for (let i = 0; i < pointX.length; i++) {
    console.log(pointX[0], pointY[0]);
    r.DrawCircle(pointX[i], pointY[i], 10, r.RED); // update x and y
  }
};

const update = (world) => {
  const { pointX, pointY } = world;
};

const draw = (world) => {
  const { line, pointX, pointY } = world;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  r.DrawLineEx(line.start, line.end, 4, r.WHITE);
  drawPoint(pointX, pointY);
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
