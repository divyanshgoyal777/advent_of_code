const { inputLine1, inputLine2 } = require("./input");

const directions = {
  R: { x: 1, y: 0 },
  L: { x: -1, y: 0 },
  U: { x: 0, y: 1 },
  D: { x: 0, y: -1 },
};

const getCommands = (line) => line.split(",");

const getCoordinate = (prev, direction, step) => ({
  x: prev.x + directions[direction].x * step,
  y: prev.y + directions[direction].y * step,
  sum: prev.sum + Number(step),
});

const getAllCoordinates = (commands) => {
  let prev = { x: 0, y: 0, sum: 0 };
  const coordinates = [];

  for (const command of commands) {
    const newCoordinate = getCoordinate(
      prev,
      command.slice(0, 1),
      command.slice(1),
    );

    coordinates.push(newCoordinate);
    prev = newCoordinate;
  }

  return coordinates;
};

const isBetween = (p1, p2, point) => {
  return (point >= p1 && point <= p2) || (point <= p1 && point >= p2);
};

const getIntersectionPoint = (l1p1, l1p2, l2p1, l2p2) => {
  if (isBetween(l1p1.y, l1p2.y, l2p1.y) && isBetween(l2p1.x, l2p2.x, l1p1.x)) {
    return { x: l1p1.x, y: l2p1.y };
  }
  if (isBetween(l2p1.y, l2p2.y, l1p1.y) && isBetween(l1p1.x, l1p2.x, l2p1.x)) {
    return { x: l2p1.x, y: l1p1.y };
  }

  return { x: -1, y: -1 };
};

const getPoints = (l1Coordinates, l2Coordinates) => {
  const intersectionPoints = [];

  for (let i = 0; i < l1Coordinates.length - 1; i++) {
    const l1p1 = l1Coordinates[i];
    const l1p2 = l1Coordinates[i + 1];

    for (let j = 0; j < l2Coordinates.length - 1; j++) {
      const l2p1 = l2Coordinates[j];
      const l2p2 = l2Coordinates[j + 1];
      const intersectionPoint = getIntersectionPoint(l1p1, l1p2, l2p1, l2p2);

      intersectionPoints.push(intersectionPoint);
    }
  }

  return intersectionPoints;
};

const getStepsToIntersection = (p1, point) => {
  return p1.sum + Math.abs(point.x - p1.x) + Math.abs(point.y - p1.y);
};

const getMinSteps = (points, line1Coordinates, line2Coordinates) => {
  let minSteps = Infinity;

  for (const point of points) {
    if (point.x === -1) continue;

    for (let i = 0; i < line1Coordinates.length - 1; i++) {
      const l1p1 = line1Coordinates[i];
      const l1p2 = line1Coordinates[i + 1];

      for (let j = 0; j < line2Coordinates.length - 1; j++) {
        const l2p1 = line2Coordinates[j];
        const l2p2 = line2Coordinates[j + 1];

        const intersectionPoint = getIntersectionPoint(l1p1, l1p2, l2p1, l2p2);

        if (
          point.x === intersectionPoint.x &&
          point.y === intersectionPoint.y
        ) {
          const steps1 = getStepsToIntersection(l1p1, point);
          const steps2 = getStepsToIntersection(l2p1, point);

          const totalSteps = steps1 + steps2;

          minSteps = Math.min(minSteps, totalSteps);
        }
      }
    }
  }

  return minSteps;
};

const line1Coordinates = getAllCoordinates(getCommands(inputLine1));
const line2Coordinates = getAllCoordinates(getCommands(inputLine2));
const points = getPoints(line1Coordinates, line2Coordinates);
const minSteps = getMinSteps(points, line1Coordinates, line2Coordinates);

console.log(minSteps);
