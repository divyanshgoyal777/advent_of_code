const start = 240920;
const end = 789857;

const hasAdjacentSame = (str) => {
  for (let i = 0; i < str.length - 1; i++) {
    if (str[i] === str[i + 1]) return true;
  }

  return false;
};

const isNonDecreasing = (str) => {
  for (let i = 0; i < str.length - 1; i++) {
    if (str[i] > str[i + 1]) return false;
  }

  return true;
};

let count = 0;

for (let num = start; num <= end; num++) {
  const str = String(num);

  if (hasAdjacentSame(str) && isNonDecreasing(str)) {
    count++;
  }
}

console.log(count);
