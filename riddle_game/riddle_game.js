const r = require("raylib");
const { riddles } = require("./questions");

const setup = () => {
  const screen = {
    width: 1100,
    height: 510,
    fps: 60,
    colour: { r: 121, g: 145, b: 216, a: 100 },
  };

  const index = Math.floor(Math.random() * 20);
  const user = {
    input: "",
    result: "",
    hasAnswered: false,
    shouldRetry: false,
    shouldMoveToNext: false,
  };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, "Puzzle");
  r.SetTargetFPS(screen.fps);
  r.InitAudioDevice();

  const botton = {
    retry: { x: 400, y: 300, width: 100, height: 50 },
    result: { x: 200, y: 300, width: 150, height: 50 },
    next: { x: 400, y: 300, width: 100, height: 50 },
    colour: { r: 225, g: 201, b: 116, a: 255 },
    click: r.LoadSound("sounds/click sound (1).wav"),
  };

  const background = r.LoadTexture("./board.png");

  return { screen, index, user, botton, background };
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
    r.PlaySound(botton.click);
    user.input = "";
    user.hasAnswered = false;
    user.result = "";
    user.shouldRetry = false;
    user.shouldMoveToNext = false;
  }
};

const checkRetry = (user, index) => {
  return !isCorrect(user.input, index);
};

const moveToNext = (user, index) => {
  return isCorrect(user.input, index);
};

const checkResult = (user, index) => {
  return isCorrect(user.input, index) ? "correct" : "incorrect";
};

const drawRetryOption = (user, botton) => {
  if (user.shouldRetry) {
    r.DrawRectangleRounded(botton.retry, 0.2, 10, botton.colour);
    r.DrawText(
      "Retry",
      botton.retry.x + 10,
      botton.retry.y + 10,
      25,
      r.DARKBROWN,
    );
  }
};

const drawNextOption = (user, botton) => {
  if (user.shouldMoveToNext) {
    r.DrawRectangleRounded(botton.next, 0.2, 10, botton.colour);
    r.DrawText("Next", botton.next.x + 10, botton.next.y + 10, 25, r.DARKBROWN);
  }
};

const drawBottons = (user, botton) => {
  drawRetryOption(user, botton);
  drawNextOption(user, botton);
  if (user.result) {
    r.DrawRectangleRounded(botton.result, 0.2, 10, botton.colour);
  }
};

const drawText = (index, user, botton) => {
  const shift = 10;

  r.DrawText(
    user.result,
    botton.result.x + shift,
    botton.result.y + shift,
    25,
    r.DARKGREEN,
  );

  r.DrawText(user.input, 100, 200, 30, r.GOLD);
  r.DrawText(riddles[index].riddle, 50, 100, 35, r.RAYWHITE);
};

const update = (world) => {
  if (r.IsKeyPressed(r.KEY_ENTER)) {
    world.user.hasAnswered = true;
    world.user.result = checkResult(world.user, world.index);
    if (world.user.input) {
      world.user.shouldRetry = checkRetry(world.user, world.index);
    }
    if (world.user.input) {
      world.user.shouldMoveToNext = moveToNext(world.user, world.index);
    }
  }

  getNewChance(world.botton, world.user);

  world.user.input = getUserInput(world.user);
};

const draw = (world) => {
  r.BeginDrawing();

  r.ClearBackground(r.WHITE);

  r.DrawTextureEx(world.background, { x: 0, y: 0 }, 0, 0.6, r.WHITE);

  drawBottons(world.user, world.botton);
  drawText(world.index, world.user, world.botton);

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
