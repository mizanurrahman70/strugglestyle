const path = require('node:path');

// Strapi media host for next/image (read at config time; no STRAPI_URL means no remote images).
const strapiPatterns = [];
let strapiIsLocal = false;
if (process.env.STRAPI_URL) {
  const { protocol, hostname, port } = new URL(process.env.STRAPI_URL);
  // Next 16 refuses to optimise images from private addresses; allow it only for a local Strapi (development).
  strapiIsLocal = ['localhost', '127.0.0.1', '[::1]'].includes(hostname);
  strapiPatterns.push({ protocol: protocol.replace(':', ''), hostname, port, pathname: '/uploads/**' });
}

// The CMS API (backend/): the browser reaches it through the /cms rewrite below, so cookies stay same-origin.
const cmsUrl = (process.env.CMS_API_URL || '').replace(/\/+$/, '');
const isLocal = (url) => ['localhost', '127.0.0.1', '[::1]'].includes(new URL(url).hostname);
if (cmsUrl) {
  const { protocol, hostname, port } = new URL(cmsUrl);
  strapiPatterns.push({ protocol: protocol.replace(':', ''), hostname, port, pathname: '/uploads/**' });
  strapiIsLocal = strapiIsLocal || isLocal(cmsUrl);
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The shared section registry is plain ESM linked from ../shared/sections (design D3); bundle it with the app.
  transpilePackages: ['@strugglestyle/sections'],
  // ...and Turbopack only resolves files inside its root, so the root is the repository (it holds frontend/ and shared/).
  turbopack: { root: path.join(__dirname, '..') },
  // A separate build folder lets a second build or server run beside the dev server (NEXT_DIST_DIR=.next-alt).
  distDir: process.env.NEXT_DIST_DIR || '.next',
  async rewrites() {
    return cmsUrl ? [{ source: '/cms/:path*', destination: `${cmsUrl}/:path*` }] : [];
  },
  images: { remotePatterns: strapiPatterns, ...(strapiIsLocal ? { dangerouslyAllowLocalIP: true } : {}) },
};

module.exports = nextConfig;
