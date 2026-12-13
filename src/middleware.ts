import { clerkMiddleware, createRouteMatcher } from '@/lib/clerk-middleware-compat';

const isPublicRoute = createRouteMatcher([
  '/',
  '/search(.*)',
  '/customer-care(.*)',
  '/about(.*)',
  '/careers(.*)',
  '/press(.*)',
  '/help(.*)',
  '/contact(.*)',
  '/faq(.*)',
  '/terms(.*)',
  '/privacy(.*)',
  '/cookies(.*)',
  '/login(.*)',
  '/register(.*)',
  '/property(.*)',
  '/sitemap(.*)',
  '/api/search(.*)',
  '/api/properties(.*)',
  '/api/webhooks(.*)',
]);

export default clerkMiddleware(async (auth, request) => {
  if (!isPublicRoute(request)) {
    await auth.protect();
  }
});

export const config = {
  matcher: ['/((?!.*\\..*|_next).*)', '/', '/(api|trpc)(.*)'],
};
