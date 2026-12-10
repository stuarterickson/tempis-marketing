import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Next's own trailing-slash redirect is a permanent 308 that runs before the middleware, and /get/ (the QR cards)
  // must never be answered with a permanent redirect. The middleware drops trailing slashes instead: /get/ goes
  // straight to its temporary redirect, every other page keeps the 308 it always had.
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      { source: '/play', destination: '/', permanent: true },
      { source: '/studio', destination: '/clubs', permanent: true },
      { source: '/about', destination: '/', permanent: true },
      { source: '/login', destination: 'https://app.backbeatgolf.com/login', permanent: false },
      { source: '/privacy', destination: 'https://app.backbeatgolf.com/privacy', permanent: false },
      { source: '/terms', destination: '/support', permanent: false },
      { source: '/help', destination: '/support', permanent: false },
    ];
  },
};

export default nextConfig;
