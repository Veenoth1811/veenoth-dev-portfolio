/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
       {
        protocol: "https",
        hostname: "upload.wikimedia.org", 
      },
      {
        protocol: "https",
        hostname: "www.docker.com",
      },
    ],
    unoptimized: true,
  },
  swcMinify: true,
};

export default nextConfig;
