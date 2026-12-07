const text = "'I'm the cook,' he said, 'it's my job.'";

export function convertQuotes(text) {
  return text.replace(/(^|\P{L})'|'(\P{L}|$)/gu, '$1"$2');
}
