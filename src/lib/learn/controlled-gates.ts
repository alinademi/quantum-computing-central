// "Put the phase on one box": P(α) on the control, P(β) on the target, CNOT, P(γ) on the target, CNOT. No DOM.
// On |a,b⟩ the target holds a⊕b between the two CNOTs, so the state is only turned, by α·a + β·b + γ·(a⊕b) degrees.

export const DIAL = { min: -180, max: 180, step: 15 } as const;
/** How far box 11 should turn. Half of each is a step of the slider. */
export const GOALS = [30, 90, 120, 180] as const;
export const START = { goal: 90, a: 0, b: 0, g: 0 } as const;
export const NAMES = ['00', '01', '10', '11'] as const;
/** The boxes each slider turns. */
export const FEEDS = { a: [2, 3], b: [1, 3], g: [1, 2] } as const;

/** The same turn, written from −180° (left out) to 180°. */
export const wrap = (d: number): number => { const m = ((d % 360) + 360) % 360; return m > 180 ? m - 360 : m; };
export const turns = (a: number, b: number, g: number): number[] => NAMES.map((_, i) => wrap(a * (i >> 1) + b * (i & 1) + g * ((i >> 1) ^ (i & 1))));
export const matched = (goal: number, a: number, b: number, g: number): boolean[] => turns(a, b, g).map((t, i) => t === (i === 3 ? goal : 0));
export const deg = (d: number): string => `${d < 0 ? '−' : ''}${Math.abs(d)}°`;

export function report(goal: number, a: number, b: number, g: number): string {
  const n = matched(goal, a, b, g).filter(Boolean).length;
  if (n < 4) return `${n} of 4 boxes match. Move the sliders until every hand points at its ring.`;
  // Here α = β, γ = −α and 2α is the goal, or the goal less a full turn.
  const half = 2 * a === goal ? `α and β each give half of ${deg(goal)}` : `α and β each give ${deg(a)}, together the same turn as ${deg(goal)}`;
  return `All 4 match. γ acts where the bits differ and takes back what α or β put on 01 and 10. Box 11 keeps both: ${half}.${goal === 180 ? ' This gate is CZ.' : ''}`;
}
/** The longest report of each kind, for the room the lab keeps. */
export const reports = (): string[] => [report(90, 0, 0, 0), ...GOALS.flatMap((g) => [report(g, g / 2, g / 2, -g / 2), report(g, g / 2 - 180, g / 2 - 180, 180 - g / 2)])];
