const r = require("raylib");
const rd = require("./questions");

const setup = () => {
  const screen = {
    width: 800,
    height: 440,
    fps: 60,
  };

  const panels = {
    retryPanel: { x: 400, y: 300, width: 100, height: 50 },
    resultPanel: { x: 200, y: 300, width: 160, height: 50 },
  };

  const index = Math.floor(Math.random() * 6);
  const user = { input: "", hasAnswered: false, retryPressed: "" };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, "Puzzle");
  r.SetTargetFPS(screen.fps);

  const result = "";

  return { screen, index, user, result, panels };
};

const getUserInput = (user) => {
  const charCode = r.GetCharPressed();
  const letter = String.fromCharCode(charCode);
  const sholudDelete = user.input.length > 0 && !user.hasAnswered;

  if (charCode > 0 && !user.hasAnswered) user.input += letter;

  if (r.IsKeyPressed(r.KEY_BACKSPACE) && sholudDelete) {
    user.input = user.input.slice(0, -1);
  }

  return user.input;
};

const isCorrect = (input, index) => {
  const values =
    rd.riddles[index].ans[0] ||
    rd.riddles[index].ans[1] ||
    rd.riddles[index].ans[2];

  return input === values;
};

const getCollide = (x1, x2, y1, y2) => {
  if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
    const point = r.GetMousePosition();
    return (point.x > x1 && point.x < x2) || (point.y > y1 && point.y < y2);
  }
};

const retry = (user, result) => {
  user.retryPressed = result === "incorrect ❌ " ? "Retry" : "";
};

const checkResult = (user, index) => {
  return isCorrect(user.input, index) ? "correct ✅ " : "incorrect ❌ ";
};

const drawBoxes = (user, result, panels) => {
  if (user.retryPressed) {
    r.DrawRectangleRounded(panels.retryPanel, 0.2, 10, {
      r: 225,
      g: 201,
      b: 116,
      a: 255,
    });
  }
  if (result) {
    r.DrawRectangleRounded(panels.resultPanel, 0.2, 10, {
      r: 225,
      g: 201,
      b: 116,
      a: 255,
    });
  }
};

const drawText = (index, user, result, panels) => {
  r.DrawText(
    result,
    panels.resultPanel.x + 10,
    panels.resultPanel.y + 10,
    25,
    r.DARKGREEN,
  );
  r.DrawText(
    user.retryPressed,
    panels.retryPanel.x + 10,
    panels.retryPanel.y + 10,
    25,
    r.DARKBROWN,
  );
  r.DrawText(user.input, 100, 200, 25, r.BLACK);
  r.DrawText(rd.riddles[index].riddle, 70, 100, 35, r.RED);
};

const update = (world) => {
  if (r.IsKeyPressed(r.KEY_ENTER)) {
    world.user.hasAnswered = true;
    world.result = checkResult(world.user, world.index);
  }

  retry(world.user, world.result);
  world.user.input = getUserInput(world.user);
};

const draw = (world) => {
  r.BeginDrawing();

  r.ClearBackground({ r: 253, g: 244, b: 205, a: 100 });

  drawBoxes(world.user, world.result, world.panels);
  drawText(world.index, world.user, world.result, world.panels);

  r.EndDrawing();
};

const loop = (world) => {
  while (!r.WindowShouldClose()) {
    draw(world);
    update(world);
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
