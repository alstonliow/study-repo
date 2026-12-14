import type {PseudoLine} from './data.ts';

/**
 * Scenes name pseudocode lines by a piece of their text, never by number
 * (meta/SPEC.md §18.3): `line(lines, 'decrease_key')`. Maths is matched as its
 * TeX source. A match that fails or is ambiguous throws, which stops the build.
 */
export function line(lines: PseudoLine[], match: string): number {
  // a trailing #k picks the k-th of several lines with the same text (two operations that share a loop line)
  const nth = /#(\d+)$/.exec(match);
  if (nth) {
    const hits = lines.flatMap((l, i) => (l.text.includes(match.replace(/#\d+$/, '')) ? [i] : []));
    const k = Number(nth[1]);
    if (k < 1 || k > hits.length) throw new Error(`pseudocode: "${match}": only ${hits.length} lines match`);
    return hits[k - 1];
  }
  // a leading ^ matches at the start of the line (a line whose text also occurs inside a longer one)
  const hits = lines.flatMap((l, i) => ((match.startsWith('^') ? l.text.startsWith(match.slice(1)) : l.text.includes(match)) ? [i] : []));
  if (hits.length !== 1) {
    const where = hits.map(i => `\n  ${lines[i].n ?? '-'}: ${lines[i].text}`).join('');
    throw new Error(`pseudocode: "${match}" matches ${hits.length} lines${where}`);
  }
  return hits[0];
}
