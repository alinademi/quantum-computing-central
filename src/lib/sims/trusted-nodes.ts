// A chain of relay stations that pass a key along, and a small made-up risk model for it.
// Keys are bits held in a number. Nothing here describes a real network.
import { makeGuess } from '../guess.ts';
import { InputError, parseBoundedDecimal, type MathLab } from './math-lab.ts';

/** Hop keys k1..k(n+1) for n stations; station i announces k(i) XOR k(i+1). */
export const announce = (keys: number[]): number[] => keys.slice(1).map((k, i) => k ^ keys[i]);

/** The first hop key, from any later hop key and the announcements made before it. */
export const recover = (key: number, said: number[]): number => said.reduce((k, c) => k ^ c, key);

/**
 * Chance that every one of `paths` separate paths has at least one of its `stations` taken over,
 * when each station is taken over with chance q, each on its own.
 */
export const exposure = (stations: number, paths: number, q: number): number => (1 - (1 - q) ** stations) ** paths;

const percent = (x: number) => Number((100 * x).toPrecision(3)) + '%';
const whole = (text: string, label: string, low: number, high: number) => {
  const n = parseBoundedDecimal(text, label, low, high, 8);
  if (!Number.isInteger(n)) throw new InputError(label + ': enter a whole number from ' + low + ' to ' + high + '.');
  return n;
};

export const mathLab: MathLab = {
  controls: [
    { key: 'km', label: 'Fiber from end to end (km)', initial: '400', hint: '1 to 10000' },
    { key: 'stations', label: 'Stations on each path', initial: '4', hint: 'A whole number from 0 to 20' },
    { key: 'paths', label: 'Separate paths', initial: '1', hint: 'A whole number from 1 to 5' },
    { key: 'q', label: 'Made-up chance that one station is taken over (%)', initial: '5', hint: '0 to 100. You invent it: it is not a measured risk.' },
  ],
  run: (v) => {
    const km = parseBoundedDecimal(v.km, 'Fiber', 1, 10000, 12);
    const stations = whole(v.stations, 'Stations', 0, 20);
    const paths = whole(v.paths, 'Paths', 1, 5);
    const q = parseBoundedDecimal(v.q, 'Chance of a takeover', 0, 100, 12) / 100;
    const hop = km / (stations + 1);
    return [
      { label: 'Length of each hop', value: Number(hop.toPrecision(3)) + ' km' },
      { label: 'Share of light that gets through one hop, at 0.2 dB per km', value: percent(10 ** (-0.2 * hop / 10)) },
      { label: 'Key links to run', value: String(paths * (stations + 1)) },
      { label: 'Stations that each learn the whole key', value: String(paths === 1 ? stations : 0) },
      { label: 'Chance that takeovers give away the key', value: percent(exposure(stations, paths, q)) },
    ];
  },
};

const choices = ['Stays about 19%', 'Rises from about 19% to about 34%', 'Falls from about 19% to about 10%'];
const [before, after] = [exposure(4, 1, 0.05), exposure(8, 1, 0.05)];
export const guess = makeGuess({
  question: 'Say each station is taken over with chance 5%, a made-up number, each on its own. A single chain goes from 4 stations to 8. What happens to the chance that at least one of its stations is taken over?',
  choices,
  answer: Math.abs(after - before) < 0.005 ? 0 : after > before ? 1 : 2,
  why: 'One taken-over station is enough, and more stations give more places for that to happen: 1 − 0.95⁴ is about 19% and 1 − 0.95⁸ about 34%.',
});
