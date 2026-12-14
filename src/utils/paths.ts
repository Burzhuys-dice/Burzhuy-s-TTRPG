import { ParsedRoute, resolveSectionRoute } from '../config/sections';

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
  const base = import.meta.env.BASE_URL || './';
  if (base !== '/' && base !== './' && path.startsWith(base)) {
    return path;
  }
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return base.endsWith('/') ? `${base}${cleanPath}` : `${base}/${cleanPath}`;
}

export function getInitialParsedRoute(): ParsedRoute {
  if (typeof window === 'undefined') return { section: 'start' };
  const hash = window.location.hash.replace(/^#/, '');
  if (hash) {
    const [routePart] = hash.split('?');
    return resolveSectionRoute(routePart);
  }
  const pathname = window.location.pathname;
  if (pathname && pathname !== '/' && !pathname.endsWith('index.html')) {
    return resolveSectionRoute(pathname);
  }
  return { section: 'start' };
}
