import { runEgg } from "./egg.js";

runEgg(`
  do(
    define(sum, fun(a,
      do(
        define(i, 0),
        define(result, 0),
        while(<(i, length(a)),
          do(
            define(result, +(result, element(a, i))),
            define(i, +(i, 1))
          )
        ),
        result
      )
    )),
    print(sum(array(1, 2, 3)))
  )
`);
