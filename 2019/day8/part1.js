const { input } = require("./input");
// const input = [122222222021];

const cols = 25;
const rows = 6;
const layerSize = cols * rows;

const countDigits = (layer, targetDigit) =>
  layer.flat().filter((d) => d === targetDigit).length;

const updateLayerWithFewestZeros = (layer, layerIdx, details) => {
  const zerosCount = countDigits(layer, 0);

  if (zerosCount < details.fewestZerosCount) {
    details.fewestZerosCount = zerosCount;
    details.layerWithFewestZeros = {
      layerIdx,
      zeros: zerosCount,
      layer,
    };
  }
};

const createLayers = (input) => {
  const digits = input.join("").split("").map(Number);
  const layers = {};
  const details = {
    fewestZerosCount: Infinity,
    layerWithFewestZeros: null,
  };

  for (let i = 0; i < digits.length; i += layerSize) {
    const layer = [];

    for (let row = 0; row < rows; row++) {
      const currentRow = [];

      for (let col = 0; col < cols; col++) {
        currentRow.push(digits[i + row * cols + col]);
      }

      layer.push(currentRow);
    }
    const layerIdx = i / layerSize;

    layers[layerIdx] = layer;
    updateLayerWithFewestZeros(layer, layerIdx, details);
  }

  return {
    layers,
    layerWithFewestZeros: details.layerWithFewestZeros,
  };
};

const { layers, layerWithFewestZeros } = createLayers(input);

// console.log("Layers:", layers);
// console.log("Layer with fewest zeros:", layerWithFewestZeros);

const onesCount = countDigits(layerWithFewestZeros.layer, 1);
const twosCount = countDigits(layerWithFewestZeros.layer, 2);

console.log(
  "Number of 1 digits multiplied by the number of 2 digit: ",
  onesCount * twosCount,
);
