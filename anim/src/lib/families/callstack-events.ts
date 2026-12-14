/**
 * Events of the call-stack family (meta/SPEC.md §18.4 item 6): frames that
 * push and pop with their locals, for recursion (a factorial, merge sort,
 * depth-first search). Plain TS (no rendering imports).
 */
export type Key = number | string;

export type CallEvent =
  | {t: 'call'; fn: string; args: Key[]; locals?: [string, Key][]} // a frame is pushed: fn(args), with locals
  | {t: 'local'; name: string; value: Key} // a local of the top frame is set
  | {t: 'return'; value?: Key; into?: string} // the top frame is popped; its value flies to the caller's local `into`
  | {t: 'done'};

/** A call as the stack prints it: fact(3). */
export const callText = (fn: string, args: Key[]) => `${fn}(${args.join(', ')})`;

/** The events of fact(n) = n · fact(n − 1), fact(0) = 1; returns n!. */
export function* factorial(n: number): Generator<CallEvent, number, void> {
  yield {t: 'call', fn: 'fact', args: [n]};
  if (n === 0) {
    yield {t: 'return', value: 1, into: 'r'};
    return 1;
  }
  const r = yield* factorial(n - 1); // its return value lands in this frame's r
  yield {t: 'return', value: n * r, into: 'r'};
  return n * r;
}

/** The deepest the stack gets in a run. */
export function depth(events: CallEvent[]) {
  let d = 0, most = 0;
  for (const e of events) {
    if (e.t === 'call') most = Math.max(most, ++d);
    if (e.t === 'return') d--;
  }
  return most;
}
