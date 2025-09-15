import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
  devIndicators: false,
  images: {
    domains: ['https://bngkwrizopcjahzzffdy.supabase.co'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'bngkwrizopcjahzzffdy.supabase.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;