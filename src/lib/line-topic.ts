// A path's topic, which colors its line.
import { stop, type Line } from './curriculum.ts';

/** Paths whose topic is named by hand. Every other path has the topic of most of its lessons. */
export const NAMED_TOPICS: Record<string, string> = {
  'Noise and channels': 'information',
  'Beyond Bell': 'information',
  'Grading a machine': 'hardware',
  'Road to advantage': 'industry',
};

/** The topic (region id) that colors a path's line. */
export function lineTopic(line: Line): string {
  const regions = line.stops.map((id) => stop(id).region);
  const count = (r: string) => regions.filter((x) => x === r).length;
  return NAMED_TOPICS[line.name] ?? regions.reduce((a, b) => (count(b) > count(a) ? b : a));
}

/** The color of a path's line and dot: its topic's, but First steps has the site's copper. */
export const lineColor = (line: Line) => (line.name === 'First steps' ? 'var(--trail)' : `var(--r-${lineTopic(line)})`);
