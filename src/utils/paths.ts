import { buildHashUrl, ParsedRoute, resolveSectionRoute } from '../config/sections';

export function getBasePath(): string {
  const base = import.meta.env.BASE_URL || '/';
  return base.endsWith('/') ? base : `${base}/`;
}

/**
 * Builds a full internal hash href prefixed with Vite's BASE_URL
 * (e.g. "/Burzhuy-s-TTRPG/#/aos" on GitHub Pages, or "/#/aos" at root).
 */
export function buildHashHref(route: string, anchorId?: string): string {
  const base = getBasePath();
  if (anchorId) {
    return `${base}#${anchorId}`;
  }
  const resolved = resolveSectionRoute(route);
  return `${base}${buildHashUrl(resolved.section, resolved.subtab)}`;
}

/**
 * Resolves a local media path (e.g. "/media/images/home_02.png")
 * relative to Vite's BASE_URL so it works both at "/" and on GitHub Pages "/repo/".
 */
export function resolveMediaUrl(path: string): string {
  if (!path) return '';
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('data:') ||
    path.startsWith('blob:')
  ) {
    return path;
  }
  const base = getBasePath();
  if (base !== '/' && base !== './' && path.startsWith(base)) {
    return path;
  }
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${base}${cleanPath}`;
}

export function getInitialParsedRoute(): ParsedRoute {
  if (typeof window === 'undefined') return { section: 'start' };
  const hash = window.location.hash.replace(/^#/, '');
  if (hash) {
    const [routePart] = hash.split('?');
    return resolveSectionRoute(routePart);
  }
  const base = getBasePath();
  let pathname = window.location.pathname;
  if (base !== '/' && pathname.startsWith(base)) {
    pathname = pathname.slice(base.length - 1);
  }
  if (pathname && pathname !== '/' && !pathname.endsWith('index.html')) {
    return resolveSectionRoute(pathname);
  }
  return { section: 'start' };
}
