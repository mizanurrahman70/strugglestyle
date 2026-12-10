// The look renders and swatches the site ships as files (frontend/public/products/woven/looks, images/swatches).
// A picture of the avatar exists for every pair of these garments in every colour of these fabrics. A builder that
// uses these keys gets those pictures without uploading anything; for any other garment, fabric or colour, the
// editor uploads the avatar pictures in the collection tab ("Avatar pictures"), and until then the avatar shows a
// "picture missing" card that names the combination.

export const RENDER_GARMENTS = Object.freeze({ shirt: 'top', blazer: 'top', dress: 'full', pants: 'bottom', skirt: 'bottom' });

export const RENDER_FABRICS = Object.freeze({
  'ss-w06': Object.freeze(['white', 'sky', 'sage', 'black']),
  'ss-s07': Object.freeze(['champagne', 'emerald', 'lilac', 'black']),
  'ss-d01': Object.freeze(['indigo', 'mid-wash', 'ecru', 'black']),
});
