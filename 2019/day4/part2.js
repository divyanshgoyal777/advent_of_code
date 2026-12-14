const start = 240920;
const end = 789857;

const hasPairOnly = (str) => {
  let count = 1;

  for (let i = 0; i < str.length - 1; i++) {
    if (str[i] === str[i + 1]) {
      count++;
    } else {
      if (count === 2) return true;
      count = 1;
    }
  }

  return count === 2;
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

  if (hasPairOnly(str) && isNonDecreasing(str)) {
    count++;
  }
}

console.log(count);
