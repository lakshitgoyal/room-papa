import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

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
