// Strapi media host for next/image (read at config time; no STRAPI_URL means no remote images).
const strapiPatterns = [];
if (process.env.STRAPI_URL) {
  const { protocol, hostname, port } = new URL(process.env.STRAPI_URL);
  strapiPatterns.push({ protocol: protocol.replace(':', ''), hostname, port, pathname: '/uploads/**' });
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // A separate build folder lets a second build or server run beside the dev server (NEXT_DIST_DIR=.next-alt).
  distDir: process.env.NEXT_DIST_DIR || '.next',
  images: { remotePatterns: strapiPatterns },
};

module.exports = nextConfig;
