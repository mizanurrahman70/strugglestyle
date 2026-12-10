// Storage keys name a file inside the storage root, for example `2026/12/ab12cd.webp`.
// They end up in file paths and URLs, so only a conservative character set is allowed.
const SEGMENT = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;

export function assertValidKey(key) {
  const ok =
    typeof key === 'string' &&
    key.length > 0 &&
    key.length <= 200 &&
    !key.includes('..') &&
    key.split('/').every((segment) => SEGMENT.test(segment));
  if (!ok) throw new TypeError(`Invalid storage key: ${JSON.stringify(key)}`);
  return key;
}
