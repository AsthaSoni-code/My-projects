const repeat = function (action, times) {
  for (let i = 0; i < times; i++) {
    action(i);
  }
};

console.log(repeat);

console.log(repeat());

const sum = function (a, b) {
  return a + b;
};

const sub = function (a, b) {
  return a - b;
};

const arithmatic = function (operation) {
  if (operation === "sum") return sum;
  return sub;
};

const result = arithmatic("sub");
