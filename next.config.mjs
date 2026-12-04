/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    // No ESLint config ships with this project; don't let `next build` look for one.
    ignoreDuringBuilds: true,
  },
  images: {
    // Images in /public are already sized for the web, so serve them as-is.
    unoptimized: true,
  },
};

export default nextConfig;
