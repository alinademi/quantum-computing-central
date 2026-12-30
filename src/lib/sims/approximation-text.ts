// The words under the gate search lab, shared by the built page and its script.
export const found = (axis: string, angle: string | number, r: { length: number; word: string[]; error: number }): string =>
  `Target R${axis}(${angle}°), selected budget ${r.length}: best word found ${r.word.join(' ') || 'identity'}. Actual length ${r.word.length}, rounded error ${r.error.toFixed(5)}.`;
