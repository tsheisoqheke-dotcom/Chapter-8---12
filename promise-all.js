export function Promise_all(promises) {
  return new Promise((resolve, reject) => {
    if (promises.length === 0) {
      resolve([]);
      return;
    }

    const results = new Array(promises.length);
    let remaining = promises.length;
    let settled = false;

    promises.forEach((promise, index) => {
      Promise.resolve(promise).then(
        (value) => {
          if (settled) return;
          results[index] = value;
          remaining--;
          if (remaining === 0) {
            settled = true;
            resolve(results);
          }
        },
        (reason) => {
          if (settled) return;
          settled = true;
          reject(reason);
        },
      );
    });
  });
}

