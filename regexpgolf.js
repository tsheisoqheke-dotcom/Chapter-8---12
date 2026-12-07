export const patterns = {
  carCat: /ca[rt]/,
  popProp: /pr?op/,
  ferretFerryFerrari: /ferr(et|y|ari)/,
  wordEndingIous: /\b\w*ious\b/i,
  whitespacePunctuation: /\s[.,:;]/,
  wordLongerThanSixLetters: /\p{L}{7}/u,
  wordWithoutE: /(^|\P{L})[^\P{L}e]+($|\P{L})/iu,
};
