// A lab keeps the room of its longest report from the start (data-room, base.css). Only the shape is needed, so each
// Latin letter and digit is masked by one of about its width: lines break as the words will, and the page source gives no
// answer away. Other letters stay, since ψ or θ can be wider than any mask.
const shape = (c: string): string => /\d/.test(c) ? '0' : /[ijlI]/.test(c) ? 'l' : /[frt]/.test(c) ? 'r' : /[mwMW]/.test(c) ? 'm' : /[A-Z]/.test(c) ? 'N' : 'n';
export const room = (reports: Iterable<string>): string =>
  [...reports].reduce((a, b) => (b.length > a.length ? b : a), '').replace(/[a-z0-9]/gi, shape);

/** At a reader's choice, keep room for what stands now and what it leads to, so nothing changes size later. No report, no room. */
export const keepRoom = (el: Element, ...reports: string[]): void => el.setAttribute('data-room', room(reports.length ? [el.textContent ?? '', ...reports] : []));
