const r = require("raylib");

const seedColours = () => {
  return [
    { r: 242, g: 67, b: 39, a: 255 },
    { r: 255, g: 102, b: 48, a: 255 },
    { r: 255, g: 143, b: 55, a: 255 },
    { r: 255, g: 181, b: 91, a: 255 },
    { r: 255, g: 211, b: 135, a: 255 },
    { r: 248, g: 229, b: 174, a: 255 },
    { r: 232, g: 239, b: 190, a: 255 },
    { r: 183, g: 224, b: 192, a: 255 },
    { r: 137, g: 213, b: 197, a: 255 },
    { r: 82, g: 190, b: 207, a: 255 },
    { r: 38, g: 157, b: 195, a: 255 },
    { r: 255, g: 235, b: 204, a: 255 },
    { r: 207, g: 232, b: 220, a: 255 },
    { r: 255, g: 125, b: 76, a: 255 },
    { r: 255, g: 194, b: 153, a: 255 },
    { r: 190, g: 226, b: 230, a: 255 },
  ];
};

const getSeedPoints = (screen, numOfSeed) => {
  const seed = [];
  const colors = seedColours();

  for (let i = 0; i < numOfSeed; i++) {
    seed.push({
      x: r.GetRandomValue(0, screen.width),
      y: r.GetRandomValue(0, screen.height),
      color: colors[r.GetRandomValue(0, colors.length - 1)],
      speed: Math.floor(r.GetRandomValue(-3, 6)),
    });
  }

  return seed;
};

module.exports = { getSeedPoints };
