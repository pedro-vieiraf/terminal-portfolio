import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  redirects: async () => [{ source: '/skills', destination: '/experience#skills', permanent: true }],
};

export default nextConfig;
