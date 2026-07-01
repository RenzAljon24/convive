/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ["resizer.otstatic.com", "picsum.photos", "fastly.picsum.photos"],
  },
};

module.exports = nextConfig;
