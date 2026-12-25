import type { NextConfig } from 'next';

const isDevelopment = process.env.NODE_ENV === 'development';

/**
 * Every page is prerendered, so there is no request in which a nonce could be made: the inline
 * scripts of Next.js need 'unsafe-inline'. Inline event handlers stay blocked, and nothing may be
 * loaded from, sent to, or framed by another site.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  // The development server needs eval for debugging, and Vercel Analytics loads its debug script.
  `script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval' https://va.vercel-scripts.com" : ''}`,
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'"
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' }
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  allowedDevOrigins: ['192.168.56.1'],
  // Keep `next dev` from writing an AGENTS.md into the repo; since 16.5 this takes both switches.
  agentRules: false,
  experimental: {
    agentUpgrade: false
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    // Only the images the site imports can be resized, so the optimizer cannot be used for others.
    localPatterns: [{ pathname: '/_next/static/media/**', search: '' }],
    // No image is shown wider than 250px, so 1080px is enough for the sharpest screens. Every
    // width listed here is also a line in the HTML.
    imageSizes: [256, 384],
    deviceSizes: [640, 750, 1080],
    // The default quality (75) softens the fine text in the round logo at small AVIF/WebP
    // sizes; the logo requests 90 to stay crisp.
    qualities: [75, 90]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders
      },
      {
        source: '/favicon.ico',
        headers: [
          {
            key: 'Cache-Control',
            // Its URL never changes, so a longer time would keep an old icon in browsers.
            value: 'public, max-age=86400'
          }
        ]
      }
    ];
  }
};

export default nextConfig;
