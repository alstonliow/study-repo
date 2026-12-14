import type {PseudoLine} from './data.ts';

/**
 * Scenes name pseudocode lines by a piece of their text, never by number
 * (meta/SPEC.md §18.3): `line(lines, 'decrease_key')`. Maths is matched as its
 * TeX source. A match that fails or is ambiguous throws, which stops the build.
 */
export function line(lines: PseudoLine[], match: string): number {
  // a leading ^ matches at the start of the line (a line whose text also occurs inside a longer one)
  const hits = lines.flatMap((l, i) => ((match.startsWith('^') ? l.text.startsWith(match.slice(1)) : l.text.includes(match)) ? [i] : []));
  if (hits.length !== 1) {
    const where = hits.map(i => `\n  ${lines[i].n ?? '-'}: ${lines[i].text}`).join('');
    throw new Error(`pseudocode: "${match}" matches ${hits.length} lines${where}`);
  }
  return hits[0];
}
