/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Typed routes catch broken internal links at build time — critical once
  // the site grows past a handful of pages.
  typedRoutes: true,

  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2560, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    remotePatterns: [
      // Add CMS / asset host patterns here as they're introduced, e.g.:
      // { protocol: 'https', hostname: 'cdn.imera.studio' },
    ],
  },

  experimental: {
    optimizePackageImports: ['lucide-react', '@react-three/drei'],
  },

  // Long-cache immutable assets; HTML/data stay revalidatable.
  async headers() {
    return [
      {
        source: '/fonts/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },

  webpack: (config) => {
    // Allows importing raw GLSL shader source as strings inside three/shaders.
    config.module.rules.push({
      test: /\.(glsl|vert|frag)$/,
      type: 'asset/source',
    });
    return config;
  },
};

export default nextConfig;
