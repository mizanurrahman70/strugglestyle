// Patterns shared by collection schemas.

/** A CSS hex colour. These values end up in inline styles, so nothing else is accepted. */
export const HEX = /^#[0-9A-Fa-f]{6}$/;
export const HEX_MESSAGE = 'Use a colour like #1E8C45';
