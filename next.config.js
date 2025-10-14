/** @type {import('next').NextConfig} */
const path = require('path');

const nextConfig = {
  // ✅ App Router مفعّل افتراضياً في Next 14 — لا حاجة لـ experimental.appDir
  images: {
    domains: ['images.unsplash.com', 'via.placeholder.com'],
    formats: ['image/webp', 'image/avif'],
  },

  // ❌ احذف كتلة i18n بالكامل (نستخدم مجلدات [locale] بدل i18n المدمج)
  // i18n: { ... }  ← احذفها

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
        ],
      },
    ];
  },

  async redirects() {
    return [
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
    ];
  },

  webpack: (config, { dev, isServer }) => {
    // إبقاء alias @ اختياري — يفيد في الإنتاج للعميل
    if (!dev && !isServer) {
      config.resolve.alias = {
        ...config.resolve.alias,
        '@': path.resolve(__dirname),
      };
    }
    return config;
  },
};

module.exports = nextConfig;
