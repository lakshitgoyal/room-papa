import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

const COOKIE_NAME = 'rp_auth_session';

interface SessionCookiePayload {
  id: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  role?: string;
}

async function readSessionCookie(): Promise<SessionCookiePayload | null> {
  try {
    const cookieStore = await cookies();
    const raw = cookieStore.get(COOKIE_NAME)?.value;
    if (!raw) return null;
    const parsed = JSON.parse(decodeURIComponent(raw)) as SessionCookiePayload;
    return parsed?.id ? parsed : null;
  } catch {
    return null;
  }
}

export async function auth(): Promise<{ userId: string | null }> {
  const session = await readSessionCookie();
  return { userId: session?.id ?? null };
}

export async function currentUser() {
  const session = await readSessionCookie();
  if (!session) return null;
  return {
    id: session.id,
    firstName: session.firstName || 'Guest',
    lastName: session.lastName || '',
    fullName: `${session.firstName || 'Guest'} ${session.lastName || ''}`.trim(),
    username: session.firstName?.toLowerCase() || 'guest',
    primaryEmailAddress: { emailAddress: session.email || 'guest@roompapa.com' },
    emailAddresses: [{ emailAddress: session.email || 'guest@roompapa.com', verification: { status: 'verified' } }],
    phoneNumbers: [] as { phoneNumber: string }[],
    publicMetadata: { role: session.role || 'customer' },
    createdAt: Date.now(),
    lastSignInAt: Date.now(),
  };
}

export async function clerkClient() {
  return {
    users: {
      async getUser(userId: string) {
        return {
          id: userId,
          fullName: 'Room Papa User',
          firstName: 'Room Papa',
          lastName: 'User',
          username: userId,
          primaryEmailAddress: { emailAddress: `${userId}@roompapa.com` },
          emailAddresses: [{ emailAddress: `${userId}@roompapa.com`, verification: { status: 'verified' } }],
          phoneNumbers: [] as { phoneNumber: string }[],
          publicMetadata: {},
          createdAt: Date.now(),
          lastSignInAt: Date.now(),
        };
      },
      async updateUser(userId: string, data?: Record<string, unknown>) {
        void data;
        return { id: userId };
      },
    },
  };
}

export function createRouteMatcher(patterns: string[]) {
  const regexes = patterns.map((p) => new RegExp(`^${p}$`));
  return (req: NextRequest) => {
    const pathname = req.nextUrl.pathname;
    return regexes.some((re) => re.test(pathname));
  };
}

export function clerkMiddleware(
  handler?: (authObj: { protect: () => void }, req: NextRequest) => void | Response | Promise<void | Response>
) {
  void handler;
  return function middleware() {
    return NextResponse.next();
  };
}
