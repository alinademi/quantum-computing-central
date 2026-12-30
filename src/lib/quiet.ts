// The labs whose slider is held: no write is read aloud until it rests.
const held = new WeakSet<Element>();

// A slider speaks when it rests: every step of a drag read aloud would be noise. A cancelled press or a drag back to the
// start fires no "change".
export const quiet = (slider: HTMLInputElement, words: Element): void => {
  slider.addEventListener('input', () => { held.add(words); words.setAttribute('aria-live', 'off'); });
  for (const type of ['change', 'pointerup', 'pointercancel']) slider.addEventListener(type, () => { held.delete(words); words.setAttribute('aria-live', 'polite'); });
};

/** A report while a run plays holds the real counts so far, unread; the write that is not playing is read once. */
export const tell = (words: Element, text: string, playing = false): void => {
  words.setAttribute('aria-busy', String(playing));
  if (playing || !held.has(words)) words.setAttribute('aria-live', playing ? 'off' : 'polite');
  if (!playing || words.textContent !== text) words.textContent = text;
};
