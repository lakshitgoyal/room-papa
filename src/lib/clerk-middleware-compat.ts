import { NextRequest, NextResponse } from 'next/server';

export function createRouteMatcher(patterns: string[]) {
  const regexes = patterns.map((p) => new RegExp(`^${p}$`));
  return (req: NextRequest) => {
    const pathname = req.nextUrl.pathname;
    return regexes.some((re) => re.test(pathname));
  };
}

export function clerkMiddleware(
  handler?: (
    authObj: { protect: () => void | Promise<void> },
    req: NextRequest
  ) => void | Response | Promise<void | Response>
) {
  void handler;
  return function middleware() {
    return NextResponse.next();
  };
}
