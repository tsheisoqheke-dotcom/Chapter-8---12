class MultiplicatorUnitFailure extends Error {}

function primitiveMultiply(a, b) {
  if (Math.random() < 0.2) {
    return a * b;
  } else {
    throw new MultiplicatorUnitFailure("klunk");
  }
}

function reliableMultiply(a, b) {
  let attempts = 0;
  while (attempts < 3) {
    try {
      return primitiveMultiply(a, b);
    } catch (e) {
      if (!(e instanceof MultiplicatorUnitFailure)) {
        throw e;
      }
      attempts++;
    }
  }
  throw new Error("Failed to multiply after 3 attempts");
}
console.log(reliableMultiply(8, 8));
