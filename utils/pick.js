// Pick the value for `key` from a map whose keys list the variants they apply to, space separated:
// pick('home', { 'base home': 'a', doc: 'b' }) → 'a'. Keeps a component's per-variant classes in its own JSX.
export function pick(key, map) {
  for (const [names, value] of Object.entries(map)) {
    if (names.split(' ').includes(key)) return value;
  }
  return undefined;
}
