// Phone header (#582): should the header be out of view? `last` is the scroll position of the last decision, `y` the position now,
// `max` the furthest the page can scroll, `h` the header's height.
export const STEP = 8; // px a move must add up to; smaller moves are ignored, so a shaky thumb does not flicker the header
export function headerScroll(away: boolean, last: number, y: number, max: number, h: number) {
  y = Math.min(Math.max(y, 0), Math.max(max, 0)); // an iOS bounce past the top or bottom counts as the edge
  if (y <= h) return { away: false, last: y }; // at the top the header always shows
  if (Math.abs(y - last) < STEP) return { away, last };
  return { away: y > last, last: y };
}
