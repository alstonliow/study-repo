/**
 * Operation scripts (meta/SPEC.md §18.2 item 1): the input of a data-structure
 * scene is a list of operations, written as the note writes them:
 *   'insert 5, insert 3, delete 3, find 7, union a b'
 * Arguments are numbers when they look like numbers, else names.
 * Plain TS (no rendering imports): tested under node.
 */
export interface Op {
  op: string;
  args: (number | string)[];
}

export function parseOps(script: string): Op[] {
  return script
    .split(/[,;\n]/)
    .map(s => s.trim())
    .filter(Boolean)
    .map(s => {
      const [op, ...rest] = s.split(/[\s()]+/).filter(Boolean);
      if (!/^[A-Za-z_][\w-]*$/.test(op)) throw new Error(`bad operation "${s}"`);
      return {op, args: rest.map(a => (/^[−-]?\d+(\.\d+)?$/.test(a) ? Number(a.replace('−', '-')) : a))};
    });
}

/** The way an operation is shown: insert(5), union(a, b). */
export const opText = (o: Op) => `${o.op}(${o.args.join(', ')})`;
