// Upgrades stored props to a definition's current version when a section is read (spec: "Schema version and
// migration"). Each step runs on a copy, so a failing migration never leaves the stored content half-changed.

/**
 * @param {object} def A section definition.
 * @param {object} props Props stored at `fromVersion`.
 * @param {number} [fromVersion] The version the props were saved with (stored on the section as `v`).
 * @returns {{ props: object, version: number, migrated: boolean }}
 */
export function migrate(def, props, fromVersion = 1) {
  if (!Number.isInteger(fromVersion) || fromVersion < 1) {
    throw new RangeError(`${def.type}: stored version must be a whole number >= 1, got ${fromVersion}`);
  }
  if (fromVersion > def.version) {
    throw new RangeError(`${def.type}: content is version ${fromVersion}, newer than this code (version ${def.version})`);
  }
  let current = props;
  for (let v = fromVersion + 1; v <= def.version; v += 1) {
    const next = def.migrations[v](structuredClone(current));
    if (typeof next !== 'object' || next === null || Array.isArray(next)) {
      throw new TypeError(`${def.type}: migration to version ${v} must return the new props object`);
    }
    current = next;
  }
  return { props: current, version: def.version, migrated: fromVersion < def.version };
}
