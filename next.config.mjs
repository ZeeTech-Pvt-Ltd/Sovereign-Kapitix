/** @type {import('next').NextConfig} */
const nextConfig = {
  // Inline the stylesheet into the HTML. The single 11KB CSS chunk was the
  // only render-blocking request on every page, and the whole of the network
  // dependency chain the PageSpeed report flagged.
  experimental: { inlineCss: true },

  // Security headers. HSTS is already sent by Vercel; these are the ones that
  // were missing from every response.
  //
  // The CSP has to allow the things the page actually loads:
  //   - 'unsafe-inline' in script-src: Next.js ships its RSC payload and the
  //     gtag config as inline scripts, and there is no nonce pipeline here.
  //   - 'unsafe-inline' in style-src: the stylesheet is inlined into the HTML
  //     (see inlineCss above) and components set inline style attributes.
  //   - googletagmanager / google-analytics: GA4 (G-2K32GJQKWT).
  //   - flagcdn.com: the country flags in the phone field.
  //   - meridianc-au.com: the lead form's POST.
  async headers() {
    const csp = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https://flagcdn.com https://www.googletagmanager.com https://*.google-analytics.com",
      "font-src 'self' data:",
      "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://region1.google-analytics.com https://www.googletagmanager.com https://meridianc-au.com",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self' https://meridianc-au.com",
      'upgrade-insecure-requests',
    ].join('; ')

    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: csp },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },


  // The redirects below are the six that lived in vercel.json, moved here so
  // they sit next to the routes they describe and are exercised by `next dev`
  // and `next start` rather than only on Vercel.
  //
  // Five of them mirror src/lib/routes.js. Anything in REMOVED_PAGES is
  // rewritten to "/" before a route can render, so a page listed there is
  // unreachable no matter what else is wired up - keep the two in step.
  async redirects() {
    return [
      // www to apex. The canonical URL in src/data/seo.js is the apex, so this
      // is what stops the two hosts competing in search.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.sovereign-kapitix.net' }],
        destination: 'https://sovereign-kapitix.net/:path*',
        permanent: true,
      },
      // Was /How-It-Works - the old casing. NOT here: Next matches a redirect
      // source case-insensitively, so a rule naming the capitalised path also
      // caught the real /how-it-works route and looped it to itself. It lives
      // in middleware.js, which can compare the path exactly.

      // The review page shipped briefly under the short slug. The live slug is
      // the brand-qualified one, so a link saved in that window still lands.
      { source: '/review', destination: '/sovereign-kapitix-review', permanent: true },
      // Replaced by /register, per the operator's register brief: "Replaces
      // /login. Set a 301 redirect from /login to /register."
      { source: '/login', destination: '/register', permanent: true },
      // Retired pages. /why-invest was superseded by /how-it-works; /app was
      // retired content. Both resolve to the homepage.
      { source: '/why-invest', destination: '/', permanent: true },
      { source: '/app', destination: '/', permanent: true },
    ]
  },
}

export default nextConfig
