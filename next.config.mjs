/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,

  // 👇 Required to silence the Turbopack/webpack conflict
  turbopack: {},

  // 👇 Forces Next to IGNORE any leftover webpack config from plugins
  webpack: () => {
    return {};
  },
};

export default nextConfig;
