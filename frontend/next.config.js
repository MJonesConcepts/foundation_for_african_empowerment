/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.FAE_NEXT_BUILD_DIR || '.next',
  turbopack: { root: require('path').resolve(__dirname, '..') },
  async redirects() {
    return [
      { source: '/our-purpose', destination: '/about', permanent: true },
      { source: '/esilalei', destination: '/projects/esilalei', permanent: true },
      { source: '/nazaret', destination: '/projects/nazaret', permanent: true },
      { source: '/privacy-policy', destination: '/transparency#privacy', permanent: true },
      { source: '/financials', destination: '/transparency#reports', permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'mariosonline.site',
      },
    ],
  },
};

module.exports = nextConfig;
