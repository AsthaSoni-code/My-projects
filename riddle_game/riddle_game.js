const r = require("raylib");
const { riddleSet } = require("./questions");
const { drawSuccessfulAttempt, drawFailedAttempt } = require("./draw_ui.js");

const setup = () => {
  const screen = {
    width: 1100,
    height: 510,
    fps: 60,
    colour: { r: 121, g: 145, b: 216, a: 100 },
  };

  const pickQue = {
    riddles: [...riddleSet],
    index: random(0, riddleSet.length),
  };

  const user = {
    input: "",
    result: "",
    score: 0,
    hasAnswered: false,
  };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, "Puzzle");
  r.SetTargetFPS(screen.fps);
  r.InitAudioDevice();

  const button = {
    retry: {
      x: screen.width - screen.width / 3,
      y: screen.height / 1.7,
      width: 100,
      height: 50,
    },
    result: {
      x: screen.width / 5.5,
      y: screen.height / 1.7,
      width: 150,
      height: 50,
    },
    next: {
      x: screen.width - screen.width / 3,
      y: screen.height / 1.7,
      width: 100,
      height: 50,
    },
    colour: { r: 225, g: 201, b: 116, a: 255 },
    click: r.LoadSound("sounds/click sound (1).wav"),
    isPressedNext: false,
  };

  const background = r.LoadTexture("./board.png");

  return { screen, pickQue, user, button, background };
};

const random = (x1, x2) => {
  return Math.floor(x1 + Math.random() * (x2 - x1));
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

const isCorrect = (input, pickQue) => {
  const { riddles, index } = pickQue;

  return riddles[index].ans.some((n) => n === input);
};

const isMouseInsideBox = (x1, x2, y1, y2) => {
  if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
    const point = r.GetMousePosition();

    return point.x >= x1 && point.x <= x2 && point.y >= y1 && point.y <= y2;
  }
};

const getNextChange = (user, pickQue, button) => {
  if (button.isPressedNext) {
    user.score++;
    pickQue.riddles.splice(pickQue.index, 1);
    pickQue.index = random(0, pickQue.riddles.length);
    button.isPressedNext = false;
  }
};

const getNewChance = (button, user, pickQue) => {
  const { x, y, width, height } = button.retry;

  if (isMouseInsideBox(x, x + width, y, y + height)) {
    r.PlaySound(button.click);
    user.input = "";
    user.hasAnswered = false;
    user.result = "";

    getNextChange(user, pickQue, button);
  }
};

const drawButtons = (user, button) => {
  if (user.hasAnswered) {
    r.DrawRectangleRounded(button.result, 0.2, 10, button.colour);
    r.DrawRectangleRounded(button.retry, 0.2, 10, button.colour);
  }
};

const formateSentence = (string, screen) => {
  const transformedSentence = [];

  let que = "";
  const words = string.split(" ");

  for (const word of words) {
    if (r.MeasureText(que + word, 35) < screen.width - 200) {
      que += word + " ";
    } else {
      que += word + "\n" + " ";
      transformedSentence.push(que);
      que = "";
    }
  }
  transformedSentence.push(que);

  return transformedSentence.join("");
};

const drawText = (pickQue, user, screen) => {
  const { riddles, index } = pickQue;

  const question = formateSentence(riddles[index].riddle, screen);

  r.DrawText(user.input, screen.width / 5.5, screen.height / 2.2, 30, r.GOLD);
  r.DrawText("Answer : ", screen.width / 22, screen.height / 2.2, 30, r.WHITE);
  r.DrawText(question, screen.width / 22, screen.height / 5.1, 35, r.RAYWHITE);
  r.DrawText("score : ", screen.width / 1.37, screen.height / 25, 30, r.GREEN);
  r.DrawText(
    `${user.score}`,
    screen.width / 1.2,
    screen.height / 20,
    25,
    r.GOLD,
  );
};

const drawResults = (pickQue, user, button, screen) => {
  if (user.hasAnswered) {
    isCorrect(user.input, pickQue, screen)
      ? drawSuccessfulAttempt(button, screen)
      : drawFailedAttempt(button, screen);
  }
};

const drawOptions = (pickQue, user, button, screen) => {
  if (user.hasAnswered) {
    r.DrawRectangle(0, 0, screen.width, screen.height, {
      r: 0,
      g: 0,
      b: 0,
      a: 150,
    });
    drawButtons(user, button);
    drawResults(pickQue, user, button, screen);
  }
};

const update = (world) => {
  if (r.IsKeyPressed(r.KEY_ENTER)) {
    world.user.hasAnswered = true;
  }

  getNewChance(world.button, world.user, world.pickQue);

  world.user.input = getUserInput(world.user);
};

const draw = (world) => {
  r.BeginDrawing();

  r.ClearBackground(r.WHITE);

  r.DrawTextureEx(world.background, { x: 0, y: 0 }, 0, 0.6, r.WHITE);

  drawText(world.pickQue, world.user, world.screen);

  drawOptions(world.pickQue, world.user, world.button, world.screen);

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
