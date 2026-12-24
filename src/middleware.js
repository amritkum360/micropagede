import { NextResponse } from 'next/server';

const STATIC_EXT_REGEX = /\.(png|jpe?g|gif|svg|ico|webp|css|js|map|txt|xml|json|woff2?|ttf|eot|pdf)$/i;

const APP_ROUTES = [
  '/api/',
  '/_next/',
  '/favicon',
  '/auth',
  '/dashboard',
  '/builder',
  '/profile',
  '/reset-password',
  '/contact',
  '/privacy-policy',
  '/terms-of-service',
  '/refund-policy',
  '/cancellation-policy',
  '/shipping-policy',
  '/subdomain/',
  '/published/',
  '/custom-domain/',
];

export function middleware(req) {
  const url = req.nextUrl.clone();
  const rawHost = req.headers.get('host') || '';
  const host = rawHost.toLowerCase();
  const hostname = host.split(':')[0];

  // Skip middleware for Next.js internals, static assets, and app routes
  if (
    STATIC_EXT_REGEX.test(url.pathname) ||
    APP_ROUTES.some((prefix) => url.pathname.startsWith(prefix))
  ) {
    return NextResponse.next();
  }

  const appDomain = (process.env.NEXT_PUBLIC_APP_DOMAIN || 'aboutwebsite.in')
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/\/+$/, '')
    .split(':')[0];

  const isLocalhost = hostname === 'localhost' || hostname === '127.0.0.1' || hostname.endsWith('.localhost');
  const isVercelPreview = hostname.endsWith('.vercel.app');
  const isMainDomain = hostname === appDomain || hostname === `www.${appDomain}`;
  const isSubdomainOfApp =
    !isLocalhost &&
    !isVercelPreview &&
    hostname.endsWith(`.${appDomain}`) &&
    !isMainDomain;
  const isLocalSubdomain = hostname.endsWith('.localhost') && hostname !== 'localhost';

  // Vercel preview/default URLs or main domain -> serve main app normally
  if (isVercelPreview || isMainDomain || hostname === 'localhost' || hostname === '127.0.0.1') {
    return NextResponse.next();
  }

  // Local subdomain (e.g., amrit.localhost:3000)
  if (isLocalSubdomain) {
    const subdomain = hostname.slice(0, -'.localhost'.length).split('.')[0];
    if (subdomain && subdomain !== 'www') {
      url.pathname = `/subdomain/${subdomain}`;
      return NextResponse.rewrite(url);
    }
    return NextResponse.next();
  }

  // Production subdomain (e.g., amrit.aboutwebsite.in)
  if (isSubdomainOfApp) {
    const subdomain = hostname.slice(0, -(appDomain.length + 1)).split('.')[0];
    if (subdomain && subdomain !== 'www' && subdomain !== 'api') {
      url.pathname = `/subdomain/${subdomain}`;
      return NextResponse.rewrite(url);
    }
    return NextResponse.next();
  }

  // Custom domain (e.g., clientbusiness.com)
  const cleanCustomHost = hostname.replace(/^www\./, '');
  url.pathname = `/custom-domain/${cleanCustomHost}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
