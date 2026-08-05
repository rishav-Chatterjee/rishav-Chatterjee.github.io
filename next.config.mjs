/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // basePath: '/portfolio',   ← DELETE THIS LINE
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
