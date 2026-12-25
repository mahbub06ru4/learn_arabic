// The sounds a teacher records: every letter's name, then the letter with fatha, kasra and damma.
const VOWELS = [['fatha', '\u064E', 'ফাতহা (যবর)', 'Fatha'], ['kasra', '\u0650', 'কাসরা (যের)', 'Kasra'], ['damma', '\u064F', 'দম্মা (পেশ)', 'Damma']];
// alif and hamza carry their vowel on a hamza seat
const syllable = (ch, mark) => (ch === 'ا' || ch === 'ء' ? (mark === '\u0650' ? 'إ' : 'أ') : ch) + mark;
const SOUNDS = LETTERS.flatMap(([id, ch, say, bn]) => [
  { id: `${id}-name`, text: ch, hint: `${bn} (${say})` },
  ...VOWELS.map(([v, mark, vbn]) => ({ id: `${id}-${v}`, text: syllable(ch, mark), hint: `${bn} + ${vbn}` })),
]);
