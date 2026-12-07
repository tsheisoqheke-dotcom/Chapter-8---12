verify(/ca[rt]/, ["my car", "bad cats"], ["camper", "high art"]);

verify(/pr?op/, ["pop culture", "mad props"], ["plop", "prrrop"]);

verify(
  /ferr(et|y|ari)/,
  ["ferret", "ferry", "ferrari"],
  ["ferrum", "transfer A"],
);

verify(
  /ious($|\P{L})/u,
  ["how delicious", "spacious room"],
  ["ruinous", "consciousness"],
);

verify(/\s[.,:;]/, ["bad punctuation ."], ["escape the dot"]);

verify(
  /\p{L}{7}/u,
  ["Siebentausenddreihundertzweiundzwanzig"],
  ["no", "three small words"],
);

verify(
  /(^|\P{L})[^\P{L}e]+($|\P{L})/iu,
  ["red platypus", "wobbling nest"],
  ["earth bed", "bedrøvet abe", "BEET"],
);

function verify(regexp, yes, no) {
  if (regexp.source === "...") return;
  let passed = true;

  for (const str of yes) {
    if (!regexp.test(str)) {
      console.log(`Failure to match '${str}'`);
      passed = false;
    }
  }
  for (const str of no) {
    if (regexp.test(str)) {
      console.log(`Unexpected match for '${str}'`);
      passed = false;
    }
  }
  if (passed) {
    console.log(`PASS: ${regexp}`);
  }
}
