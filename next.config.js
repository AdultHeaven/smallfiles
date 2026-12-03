/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  async headers() {
    const permanentCdnHeaders = [
      {
        key: 'Cache-Control',
        value: 'public, max-age=86400, s-maxage=31536000, stale-while-revalidate=86400',
      },
      {
        key: 'Cloudflare-CDN-Cache-Control',
        value: 'max-age=31536000, stale-while-revalidate=86400',
      },
      {
        key: 'CDN-Cache-Control',
        value: 'max-age=31536000, stale-while-revalidate=86400',
      },
      {
        key: 'Vercel-CDN-Cache-Control',
        value: 'max-age=31536000, stale-while-revalidate=86400',
      },
    ];

    const staticRoutes = [
      '/',
      '/features',
      '/pricing',
      '/security',
      '/status',
      '/contact',
      '/terms',
      '/privacy',
      '/dmca',
    ];

    return [
      // 1. Permanent Vercel + Cloudflare Edge CDN caching for public marketing and info pages
      ...staticRoutes.map((source) => ({
        source,
        headers: permanentCdnHeaders,
      })),

      // 2. Permanent Edge caching for public file preview pages (/f/:code, /download/:id, /file/:id)
      {
        source: '/f/:code*',
        headers: permanentCdnHeaders,
      },
      {
        source: '/download/:id*',
        headers: permanentCdnHeaders,
      },
      {
        source: '/file/:id*',
        headers: permanentCdnHeaders,
      },

      // 3. Permanent Edge caching for public media embeds (/e/:path*)
      {
        source: '/e/:id*',
        headers: permanentCdnHeaders,
      },

      // 4. Static assets caching (favicon, og-image, static icons)
      {
        source: '/favicon.ico',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
          {
            key: 'Cloudflare-CDN-Cache-Control',
            value: 'max-age=31536000',
          },
        ],
      },
      {
        source: '/og-image.png',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
          {
            key: 'Cloudflare-CDN-Cache-Control',
            value: 'max-age=31536000',
          },
        ],
      },

      // 5. Short download cache to prevent multi-connection download managers (IDM/aria2) from hammering serverless functions
      {
        source: '/api/files/download/:id*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'private, max-age=60',
          },
        ],
      },

      // 6. User-specific and mutation routes: STRICTLY NO-STORE (never cached by CDN)
      {
        source: '/dashboard/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'private, no-cache, no-store, must-revalidate, max-age=0',
          },
          {
            key: 'CDN-Cache-Control',
            value: 'no-store',
          },
          {
            key: 'Cloudflare-CDN-Cache-Control',
            value: 'no-store',
          },
          {
            key: 'Vercel-CDN-Cache-Control',
            value: 'no-store',
          },
        ],
      },
      {
        source: '/api/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'private, no-cache, no-store, must-revalidate, max-age=0',
          },
          {
            key: 'CDN-Cache-Control',
            value: 'no-store',
          },
          {
            key: 'Cloudflare-CDN-Cache-Control',
            value: 'no-store',
          },
          {
            key: 'Vercel-CDN-Cache-Control',
            value: 'no-store',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
