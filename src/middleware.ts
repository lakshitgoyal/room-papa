import { clerkMiddleware, createRouteMatcher } from '@/lib/clerk-server-compat';

const isPublicRoute = createRouteMatcher([
  '/',
  '/search',
  '/customer-care',
  '/login',
  '/register',
  '/property(.*)',
  '/api/search',
  '/api/properties',
  '/api/webhooks(.*)',
]);

export default clerkMiddleware((auth, request) => {
  
  if (!isPublicRoute(request)) {
    auth.protect();
  }

});

export const config = {
  matcher: ['/((?!.*\\..*|_next).*)', '/', '/(api|trpc)(.*)'],
};
