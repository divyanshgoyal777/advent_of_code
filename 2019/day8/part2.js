const { input } = require("./input");
// const input = [122222222021];

const cols = 25;
const rows = 6;
const layerSize = cols * rows;

const createLayers = (input) => {
  const digits = input.join("").split("").map(Number);
  const layers = {};

  for (let i = 0; i < digits.length; i += layerSize) {
    const layer = [];

    for (let row = 0; row < rows; row++) {
      const currentRow = [];

      for (let col = 0; col < cols; col++) {
        currentRow.push(digits[i + row * cols + col]);
      }

      layer.push(currentRow);
    }

    layers[i / layerSize] = layer;
  }

  return layers;
};

const decodeImage = (layers) => {
  const finalImage = Array.from({ length: rows }, () => Array(cols).fill(2));

  for (let layer of Object.values(layers)) {
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        if (finalImage[row][col] === 2 && layer[row][col] !== 2) {
          finalImage[row][col] = layer[row][col];
        }
      }
    }
  }
  return finalImage;
};

const layers = createLayers(input);

const finalImage = decodeImage(layers);

console.log(
  finalImage
    .map((row) => row.map((pixel) => (pixel === 1 ? "@" : " ")).join(""))
    .join("\n"),
);
