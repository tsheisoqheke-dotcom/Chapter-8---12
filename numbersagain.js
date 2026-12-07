const number = /^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/;

function isValidNumber(str) {
  return number.test(str);
}
const shouldMatch = [
  "1",
  "-1",
  "+15",
  "1.55",
  ".5",
  "5.",
  "1.3e2",
  "1E-4",
  "1e+12",
];
shouldMatch.forEach((str) => {
  console.log(`"${str}"  ${isValidNumber(str)} `);
});

const shouldNotMatch = [
  "1a",
  "+-1",
  "1.2.3",
  "1+1",
  "1e4.5",
  ".5.",
  "1f5",
  ".",
];
shouldNotMatch.forEach((str) => {
  console.log(`"${str}" ${isValidNumber(str)} `);
});
