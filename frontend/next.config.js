// Strapi media host for next/image (read at config time; no STRAPI_URL means no remote images).
const strapiPatterns = [];
let strapiIsLocal = false;
if (process.env.STRAPI_URL) {
  const { protocol, hostname, port } = new URL(process.env.STRAPI_URL);
  // Next 16 refuses to optimise images from private addresses; allow it only for a local Strapi (development).
  strapiIsLocal = ['localhost', '127.0.0.1', '[::1]'].includes(hostname);
  strapiPatterns.push({ protocol: protocol.replace(':', ''), hostname, port, pathname: '/uploads/**' });
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // A separate build folder lets a second build or server run beside the dev server (NEXT_DIST_DIR=.next-alt).
  distDir: process.env.NEXT_DIST_DIR || '.next',
  images: { remotePatterns: strapiPatterns, ...(strapiIsLocal ? { dangerouslyAllowLocalIP: true } : {}) },
};

module.exports = nextConfig;
