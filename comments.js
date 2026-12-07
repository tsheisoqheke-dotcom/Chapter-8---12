import { parse } from "./egg.js";

console.log(parse("# hello\nx"));
console.log(parse("a # one\n   # two\n()"));
