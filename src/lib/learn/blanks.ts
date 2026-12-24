export type Rule = { say: string; is?: number; multipleOf?: number; modulo?: number };
export type Blank = { label: string; answers: number[]; rules: Rule[]; other: string };
export type Round = {
  title: string; given: string[]; blanks: Blank[]; solution: string; done: string;
  distinct?: { boxes: number[]; say: string };
  choices?: { text: string; say: string }[];
};

/** The message after a check. A right answer is accepted before any hint is looked for. */
export function checkRound(round: Round, values: string[]): string {
  if (round.choices) return (values[0] ? round.choices[Number(values[0])]?.say : undefined) ?? 'Pick an answer first.';
  const faults: string[] = [], typed: number[] = [];
  round.blanks.forEach(({ label, answers, rules, other }, i) => {
    const text = (values[i] ?? '').trim();
    if (!/^\d{1,6}$/.test(text)) {
      faults.push(`${label}: ${text ? 'type a whole number of at most 6 digits, with no sign or dot.' : 'type a number.'}`);
      return;
    }
    const v = typed[i] = Number(text);
    if (answers.includes(v)) return;
    const rule = rules.find(r => r.multipleOf !== undefined ? v % r.multipleOf === 0 : r.modulo !== undefined ? v % r.modulo === r.is : v === r.is);
    faults.push(`${label}: ${(rule?.say ?? other).replaceAll('{v}', String(v))}`);
  });
  if (!faults.length && round.distinct && new Set(round.distinct.boxes.map(i => typed[i])).size < round.distinct.boxes.length) faults.push(round.distinct.say);
  return faults.length ? faults.join('\n') : round.done;
}
