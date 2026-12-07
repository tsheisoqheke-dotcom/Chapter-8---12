import { runEgg } from "./egg.js";

runEgg(`
  do(
    define(x, 4),
    define(setx, fun(val, set(x, val))),
    setx(50),
    print(x)
  )
`);

try {
  runEgg("set(quux, 1)");
} catch (error) {
  console.log(error.name);
}
