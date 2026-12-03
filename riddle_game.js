const r = require("raylib");
const { riddles } = require("./questions");

const setup = () => {
  const screen = {
    width: 800,
    height: 440,
    fps: 60,
    colour: { r: 121, g: 145, b: 216, a: 100 },
  };

  const botton = {
    retry: { x: 400, y: 300, width: 100, height: 50, hasPressed: false },
    result: { x: 200, y: 300, width: 150, height: 50 },
    colour: { r: 225, g: 201, b: 116, a: 255 },
  };

  const index = Math.floor(Math.random() * 13);
  const user = { input: "", hasAnswered: false, retryPressed: "" };
  const result = "";

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, "Puzzle");
  r.SetTargetFPS(screen.fps);

  return { screen, index, user, result, botton };
};

const getUserInput = (user) => {
  const charCode = r.GetCharPressed();
  const letter = String.fromCharCode(charCode);
  const shouldDelete = user.input.length > 0 && !user.hasAnswered;

  if (charCode > 0 && !user.hasAnswered) user.input += letter;

  if (r.IsKeyPressed(r.KEY_BACKSPACE) && shouldDelete) {
    user.input = user.input.slice(0, -1);
  }

  return user.input;
};

const isCorrect = (input, index) => {
  return (
    input === riddles[index].ans[0] ||
    input === riddles[index].ans[1] ||
    input === riddles[index].ans[2]
  );
};

const isMouseInsideBox = (x1, x2, y1, y2) => {
  if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
    const point = r.GetMousePosition();
    console.log(point);

    return point.x >= x1 && point.x <= x2 && point.y >= y1 && point.y <= y2;
  }
};

const getNewChance = (botton, user) => {
  const { x, y, width, height } = botton.retry;

  if (isMouseInsideBox(x, x + width, y, y + height)) {
    user.input = "";
    user.hasAnswered = false;
    botton.retry.hasPressed = false;
  }
};

const checkRetry = (user, botton) => {
  console.log(botton.retry.hasPressed);
  user.retryPressed = botton.retry.hasPressed ? "Retry" : "";
};

const checkResult = (user, index) => {
  return isCorrect(user.input, index) ? "correct" : "incorrect";
};

const drawBottons = (user, result, botton) => {
  if (user.retryPressed) {
    r.DrawRectangleRounded(botton.retry, 0.2, 10, botton.colour);
  }
  if (result) {
    r.DrawRectangleRounded(botton.result, 0.2, 10, botton.colour);
  }
};

const drawText = (index, user, result, botton) => {
  const shift = 10;
  r.DrawText(
    result,
    botton.result.x + shift,
    botton.result.y + shift,
    25,
    r.DARKGREEN,
  );
  r.DrawText(
    user.retryPressed,
    botton.retry.x + shift,
    botton.retry.y + shift,
    25,
    r.DARKBROWN,
  );
  r.DrawText(user.input, 100, 200, 25, r.BLACK);
  r.DrawText(riddles[index].riddle, 70, 100, 35, r.RED);
};

const update = (world) => {
  if (r.IsKeyPressed(r.KEY_ENTER)) {
    world.user.hasAnswered = true;
    world.botton.retry.hasPressed = true;
    world.result = checkResult(world.user, world.index);
  }

  checkRetry(world.user, world.botton);

  getNewChance(world.botton, world.user);

  world.user.input = getUserInput(world.user);
};

const draw = (world) => {
  r.BeginDrawing();

  r.ClearBackground(r.WHITE);

  r.DrawRectangleGradientV(
    0,
    0,
    world.screen.width,
    world.screen.height,
    world.screen.colour,
    r.RAYWHITE,
  );
  drawBottons(world.user, world.result, world.botton);
  drawText(world.index, world.user, world.result, world.botton);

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
