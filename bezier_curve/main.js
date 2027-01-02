const r = require("raylib");

const setup = () => {
  const screen = { width: 700, height: 600, fps: 60 };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, "Bezier Curve");
  r.SetTargetFPS(screen.fps);

  const line = { start: { x: 200, y: 200 }, end: { x: 370, y: 400 } };

  const numOfPoints = 200;

  const pointXArray = getPoints(line.start.x, line.end.x, numOfPoints, 1);
  const pointYArray = getPoints(line.start.y, line.end.y, numOfPoints, 1);

  const index = 0;

  const pointPos = { x: pointXArray[index], y: pointYArray[index] };

  return { line, pointXArray, pointYArray, pointPos, index };
};

const lerp = (a, b, t) => {
  t = Math.min(1, Math.max(0, t));
  return a + (b - a) * t;
};

const getPoints = (start, end, n, t) => {
  const parts = t / (n - 1);
  const points = [];

  for (let i = 0; i < t; i += parts) {
    console.log(parts, i);

    points.push(lerp(start, end, i));
  }
  return points;
};

const drawPoint = (pointPos) => {
  r.DrawCircle(pointPos.x, pointPos.y, 10, r.RED);
};

const update = (world) => {
  if (world.index < world.pointXArray.length - 1) {
    world.index++;
  }
  world.pointPos.x = world.pointXArray[world.index];
  world.pointPos.y = world.pointYArray[world.index];
};

const draw = (world) => {
  const { line } = world;

  r.BeginDrawing();
  r.ClearBackground(r.BLACK);

  r.DrawLineEx(line.start, line.end, 4, r.WHITE);
  drawPoint(world.pointPos);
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
