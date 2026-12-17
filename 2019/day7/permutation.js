const permutation = (string, idx = 0, result = []) => {
  string = Array.isArray(string) ? string : string.split("");

  if (idx === string.length) {
    result.push([...string].map(Number));
    return;
  }

  for (let i = idx; i < string.length; i++) {
    [string[idx], string[i]] = [string[i], string[idx]];
    permutation(string, idx + 1, result);
    [string[idx], string[i]] = [string[i], string[idx]];
  }

  return result;
};

module.exports = { permutation };
