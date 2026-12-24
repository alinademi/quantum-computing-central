/** Keeps a ket such as −|−⟩ on one line: a word joiner between its characters. */
export const keepKets = (text: string): string => text.replace(/−?\|[^|⟩ ]{1,3}⟩/g, ket => [...ket].join('\u2060'));
