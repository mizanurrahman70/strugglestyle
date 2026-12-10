// Helpers for checking where a request came from (used by the CSRF and origin guards).
export const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

/** The origin (`https://host:port`) of a URL string, or null when it is not a valid URL. */
export const originOf = (value) => {
  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
};
