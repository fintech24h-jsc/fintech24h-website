import type { APIContext, MiddlewareNext } from 'astro';
import { defineMiddleware } from 'astro:middleware';
import { seasons } from './data/dealmakers/seasons';
import { withSecurityHeaders } from './lib/securityHeaders';

const CANONICAL_HOST = 'fintech24h.com';
const WWW_HOST = `www.${CANONICAL_HOST}`;
const LEGACY_PAGED_CATEGORY_SLUGS = new Set(['knowledge', 'news', 'partner-relationship']);

// Astro emits these as static index.html files under a trailing-slash path,
// so the slashless form 404s unless something adds the slash. public/_redirects
// already does this — but only when the request already has the right host
// and protocol. A www/http request for one of these hits this middleware
// first, which fixes the host/protocol but (without this list) leaves the
// slash missing, forcing a second redirect through _redirects. Listing them
// here too means both fixes land in the same 301.
const TRAILING_SLASH_PATHS = new Set([
  '/about', '/careers', '/careers/content-social-media-specialist', '/careers/community-partnership-specialist',
  '/contact', '/growth-os', '/privacy', '/services', '/services/ai-marketing', '/services/business-development',
  '/services/community-growth', '/services/custom-solutions', '/services/event-marketing', '/services/kol-marketing',
  '/services/pr-media', '/terms',
]);

function canonicalPathname(pathname: string): string {
  const lowercasePath = pathname.toLowerCase();

  // Historic homepage files have a single equivalent and should not create
  // an additional hop through the legacy dynamic route.
  if (lowercasePath === '/home' || lowercasePath === '/home.html') return '/';

  // WordPress commonly exposed this underscore variant; Astro publishes the
  // canonical hyphenated sitemap index instead.
  if (lowercasePath === '/sitemap_index.xml') return '/sitemap-index.xml';

  // Dynamic blog, category and author routes are canonical without a trailing
  // slash. These routes otherwise serve both variants as separate 200 pages.
  if (
    pathname !== '/' &&
    pathname.endsWith('/') &&
    (pathname === '/blog/' || pathname.startsWith('/blog/') || pathname.startsWith('/author/'))
  ) {
    return pathname.slice(0, -1);
  }

  if (TRAILING_SLASH_PATHS.has(pathname)) return `${pathname}/`;

  return pathname;
}

const isLocalDevHost = (hostname: string) =>
  hostname === 'localhost' || hostname === '127.0.0.1' || hostname.endsWith('.local');

function canonicalize(context: APIContext, next: MiddlewareNext): Response | Promise<Response> {
  const target = new URL(context.url);

  // `npm run dev` always serves plain http:// on localhost, which would
  // otherwise trip the protocol/host canonicalization below and 301 every
  // local request straight to production — making it impossible to preview
  // changes before deploying. Skip canonicalization entirely for local dev
  // hosts; it never applies in production since the live site is never
  // reached at "localhost".
  if (isLocalDevHost(target.hostname)) return next();
  const normalizedPathname = canonicalPathname(target.pathname);
  const isLegacyCategory = /^\/category\/([^/]+)\/?$/i.exec(target.pathname);
  const isLegacyPagedCategory = /^\/category\/([^/]+)\/page\/\d+\/?$/i.exec(target.pathname);
  // /blog/page/N (N >= 2) is a real paginated page; only the meaningless page 0/1 collapses to /blog.
  const isLegacyBlogPage = /^\/blog\/page\/(?:0|1)\/?$/i.test(normalizedPathname);
  const isLegacyBlogFeed = /^\/blog\/feed\/?$/i.test(normalizedPathname);
  // Only the bare /author/admin archive (and its query variants) collapses here; /author/admin/page/N
  // is left to the author route, which 301s it to the matching /author/phat-vo/page/N.
  const isLegacyAdminArchive = /^\/author\/admin\/?$/i.test(normalizedPathname);
  const isBlogIndex = normalizedPathname === '/blog';
  // With only one season, /dealmakers/ is a stub that just points at it —
  // a real 301 here beats the page's client-side meta-refresh (no flash,
  // no 1s delay, unambiguous for crawlers). Once a second season exists
  // this stops firing and /dealmakers/ becomes a real picker page again,
  // matching the `seasons.length > 1` gate in dealmakers/index.astro.
  const isDealmakersRoot = normalizedPathname === '/dealmakers' || normalizedPathname === '/dealmakers/';
  const activeSeason = seasons.find((s) => s.status === 'active') ?? seasons[0];

  if (isLegacyCategory) {
    target.pathname = `/blog/category/${isLegacyCategory[1]}`;
    target.search = '';
  } else if (isLegacyPagedCategory && LEGACY_PAGED_CATEGORY_SLUGS.has(isLegacyPagedCategory[1].toLowerCase())) {
    // The current blog has no crawlable archive pagination. Preserve the
    // topical archive instead of returning a 404 for historic WP page URLs.
    target.pathname = `/blog/category/${isLegacyPagedCategory[1].toLowerCase()}`;
    target.search = '';
  } else {
    target.pathname = normalizedPathname;

    if (isDealmakersRoot && seasons.length === 1) {
      target.pathname = activeSeason.href;
      target.search = '';
    } else if (isLegacyBlogFeed) {
      // Astro's site-wide RSS feed replaces the legacy WordPress blog feed.
      target.pathname = '/rss.xml';
      target.search = '';
    } else if (isLegacyBlogPage) {
      // Page 0/1 is the blog index itself, so consolidate it with /blog.
      target.pathname = '/blog';
      target.search = '';
    } else if (isLegacyAdminArchive) {
      // Only admin has a current author archive. Collapse its obsolete
      // pagination/query variants without guessing destinations for other
      // removed authors.
      target.pathname = '/author/admin';
      target.search = '';
      // The blog index intentionally has no query-string variants. Preserve the
      // existing behaviour, but collapse the URL in the same permanent redirect.
    } else if (isBlogIndex && target.search) {
      // Legacy ?paged=N / ?page=N goes to the real paginated URL; any other query is dropped.
      const legacyPage = Number(target.searchParams.get('paged') ?? target.searchParams.get('page'));
      if (Number.isInteger(legacyPage) && legacyPage >= 2) target.pathname = `/blog/page/${legacyPage}`;
      target.search = '';
    }
  }

  const isWrongHost = target.hostname.toLowerCase() === WWW_HOST;
  const isInsecureProtocol = target.protocol !== 'https:';
  const hasChangedUrl = target.pathname !== context.url.pathname || target.search !== context.url.search;

  // A canonical tag is only a hint, so protocol variants must redirect rather
  // than serve a second 200 response. This keeps HTTP, www, legacy paths and
  // query variants on a single permanent URL.
  if (isWrongHost || isInsecureProtocol || hasChangedUrl) {
    target.protocol = 'https:';
    target.hostname = CANONICAL_HOST;
    target.port = '';
    return Response.redirect(target, 301);
  }

  return next();
}

// public/_headers never reaches Worker-rendered responses, so security
// headers for SSR pages (and the redirects above) are added here.
export const onRequest = defineMiddleware(async (context, next) =>
  withSecurityHeaders(await canonicalize(context, next)),
);
