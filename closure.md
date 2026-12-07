# Egg Closure

`fun` creates a JavaScript function and keeps the Egg `scope` object in its
closure. When called, `fun` creates a new local scope with `scope` as its
prototype. The parameters are own properties of that local scope.

The evaluator looks for bindings in the local scope first, then follows
`Object.getPrototypeOf` through outer scopes. JavaScript closures retain the
outer Egg scope even after the outer function has returned. Therefore,
`f(4)(5)` uses `a = 4` from the outer scope and `b = 5` from the inner call,
returning `9`.
