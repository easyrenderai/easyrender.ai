import { withSentryConfig } from '@sentry/nextjs/config';
import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
import { ROUTABLE_LOCALES } from './i18n/config';
import { gaMeasurementId } from './lib/analytics/config';
import { PUBLIC_PHOTO_VERSION } from './lib/public-models';
import { NOINDEX_HEADER_PATHS } from './lib/seo/noindex';
import { ROUTES } from './lib/seo/routes';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const STATIC_MEDIA_PATHS = [
  '/studio/:path*',
  '/showcase/:path*',
  '/motion/:path*',
  '/blog/:path*',
  '/compare/:path*',
];

const nextConfig: NextConfig = {
  // A self-contained server for the container image (apps/web/Dockerfile). Vercel packages its own.
  output: process.env.NEXT_STANDALONE === '1' ? 'standalone' : undefined,
  env: { NEXT_PUBLIC_GA_MEASUREMENT_ID: gaMeasurementId() },
  experimental: {
    optimizePackageImports: ['lucide-react', 'recharts', 'radix-ui'],
  },
  images: {
    qualities: [75, 85],
    // On our own server the default is half of the free disk, which other projects share. Vercel
    // has its own image store and ignores this.
    maximumDiskCacheSize: 500_000_000,
    localPatterns: [
      { pathname: '/**', search: '' },
      { pathname: '/showcase/armchair.jpg', search: `?v=${PUBLIC_PHOTO_VERSION}` },
    ],
  },
  transpilePackages: [
    '@easyrender/core',
    '@easyrender/db',
    '@easyrender/harness',
    '@easyrender/mcp',
  ],
  // Draco loads its adjacent WASM file at runtime; bundling loses that asset path.
  serverExternalPackages: ['sharp', 'pg', 'draco3dgltf'],
  // Guides are content files read at request time, so they have to travel with the deployment.
  outputFileTracingIncludes: { '/**': ['./content/**/*'] },
  async redirects() {
    return [
      ...['', ...ROUTABLE_LOCALES].flatMap((locale) => {
        const prefix = locale ? `/${locale}` : '';
        const targetPrefix = locale === 'en' ? '' : prefix;
        return [
          { source: `${prefix}/login`, destination: `${targetPrefix}/sign-in`, permanent: true },
          { source: `${prefix}/signup`, destination: `${targetPrefix}/sign-up`, permanent: true },
        ];
      }),
      { source: '/en/learn/:slug', destination: '/learn/:slug', permanent: true },
      ...ROUTABLE_LOCALES.map((locale) => ({
        source: `/${locale}/learn`,
        destination: ROUTES.blog.paths[locale],
        permanent: true,
      })),
    ];
  },
  // noindex as a response header as well as a meta tag: the header covers a route before anyone
  // adds a generateMetadata to it, which matters most for the ad landings.
  async headers() {
    return [
      ...[
        '/reset-password',
        '/verify-email',
        '/sign-in/admin',
        '/api/auth/reset-password',
        '/api/auth/verify-email',
      ].map((source) => ({
        source,
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
          { key: 'Referrer-Policy', value: 'no-referrer' },
          { key: 'Cache-Control', value: 'private, no-store' },
        ],
      })),
      {
        source: '/email/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
          { key: 'Referrer-Policy', value: 'no-referrer' },
          { key: 'Cache-Control', value: 'private, no-store' },
        ],
      },
      {
        source: '/admin/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
          { key: 'Cache-Control', value: 'private, no-store' },
        ],
      },
      ...NOINDEX_HEADER_PATHS.map((source) => ({
        source,
        headers: [{ key: 'x-robots-tag', value: 'noindex, follow' }],
      })),
      // The consent screen must never be framed: a hidden frame would let another site
      // click-jack the Allow button.
      {
        source: '/oauth/authorize',
        headers: [
          { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Cache-Control', value: 'private, no-store' },
        ],
      },
      // The studio models, photos and showcase files in public/ are served with max-age=0 by
      // default, so every visit revalidated megabytes of GLB. Their names carry no content hash,
      // so they get a day of freshness and a week of stale-while-revalidate, not `immutable`.
      // A browser can keep painting the previous bytes through that window. When a GLB is
      // replaced, bump PUBLIC_MODEL_VERSION in lib/public-models.ts so the page requests a new URL.
      ...STATIC_MEDIA_PATHS.map((source) => ({
        source,
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' },
        ],
      })),
    ];
  },
};

// Source maps upload only when SENTRY_AUTH_TOKEN is set (Vercel build); otherwise this is a no-op.
export default withSentryConfig(withNextIntl(nextConfig), {
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,
  authToken: process.env.SENTRY_AUTH_TOKEN,
  silent: !process.env.CI,
  widenClientFileUpload: true,
  tunnelRoute: '/monitoring',
});
