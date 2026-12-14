const matrics = (dimentions) => {
  const { row, column } = dimentions;
  const array = [];

  for (let i = 0; i < row; i++) {
    let nestedArray = [];
    for (let j = 0; j < column; j++) {
      nestedArray.push(0);
    }
    array.push(nestedArray);
    nestedArray = [];
  }
  return array;
};

module.exports = { matrics };
