/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // A separate build folder lets a second build or server run beside the dev server (NEXT_DIST_DIR=.next-alt).
  distDir: process.env.NEXT_DIST_DIR || '.next',
};

module.exports = nextConfig;
