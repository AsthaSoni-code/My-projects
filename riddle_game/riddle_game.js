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
  return riddles[index].ans.some((n) => n === input);
};

const isMouseInsideBox = (x1, x2, y1, y2) => {
  if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
    const point = r.GetMousePosition();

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
  }
};

const drawBottons = (user, botton) => {
  if (user.hasAnswered) {
    r.DrawRectangleRounded(botton.result, 0.2, 10, botton.colour);
    r.DrawRectangleRounded(botton.next, 0.2, 10, botton.colour);
  }
};

const drawText = (index, user, botton) => {
  const shift = 10;

  r.DrawText(user.input, 200, 200, 30, r.GOLD);
  r.DrawText("Answer : ", 50, 200, 30, r.WHITE);
  r.DrawText(riddles[index].riddle, 50, 100, 35, r.RAYWHITE);

  if (user.hasAnswered) {
    if (isCorrect(user.input, index)) {
      r.DrawText(
        "correct",
        botton.result.x + shift,
        botton.result.y + shift,
        25,
        r.DARKGREEN,
      );
      r.DrawText(
        "Next",
        botton.retry.x + shift,
        botton.retry.y + shift,
        25,
        r.DARKBROWN,
      );
    } else {
      r.DrawText(
        "incorrect",
        botton.result.x + shift,
        botton.result.y + shift,
        25,
        r.DARKGREEN,
      );
      r.DrawText(
        "Retry",
        botton.retry.x + shift,
        botton.retry.y + shift,
        25,
        r.DARKBROWN,
      );
    }
  }
};

const update = (world) => {
  if (r.IsKeyPressed(r.KEY_ENTER)) {
    world.user.hasAnswered = true;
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
