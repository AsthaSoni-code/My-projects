const tetris = require("./src/tetris.js");

const loop = (world) => {
  while (tetris.running()) {
    tetris.update(world);
    tetris.draw(world);
  }
};

const main = () => {
  const world = tetris.setup();
  loop(world);
  tetris.teardown();
};

main();
