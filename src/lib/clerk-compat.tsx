'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { X, LogOut, User as UserIcon } from 'lucide-react';

export interface CompatUser {
  id: string;
  firstName: string | null;
  lastName: string | null;
  fullName: string | null;
  username: string | null;
  imageUrl: string;
  primaryEmailAddress: { emailAddress: string } | null;
  emailAddresses: { emailAddress: string }[];
  publicMetadata: Record<string, unknown>;
}

interface AuthModalState {
  open: boolean;
  mode: 'signIn' | 'signUp';
  redirectUrl?: string;
}

interface CompatAuthContextValue {
  isLoaded: boolean;
  isSignedIn: boolean;
  userId: string | null;
  user: CompatUser | null;
  openSignIn: (options?: { redirectUrl?: string; afterSignInUrl?: string }) => void;
  openSignUp: (options?: { redirectUrl?: string; afterSignUpUrl?: string }) => void;
  signOut: (options?: { redirectUrl?: string }) => Promise<void>;
}

const STORAGE_KEY = 'rp_auth_user_v1';
const COOKIE_NAME = 'rp_auth_session';

const CompatAuthContext = createContext<CompatAuthContextValue>({
  isLoaded: true,
  isSignedIn: false,
  userId: null,
  user: null,
  openSignIn: () => {},
  openSignUp: () => {},
  signOut: async () => {},
});

function setSessionCookie(user: CompatUser | null) {
  if (typeof document === 'undefined') return;
  if (!user) {
    document.cookie = `${COOKIE_NAME}=; path=/; max-age=0; SameSite=Lax`;
    return;
  }
  const payload = encodeURIComponent(
    JSON.stringify({
      id: user.id,
      email: user.primaryEmailAddress?.emailAddress || '',
      firstName: user.firstName || '',
      lastName: user.lastName || '',
      role: (user.publicMetadata?.role as string) || 'customer',
    })
  );
  document.cookie = `${COOKIE_NAME}=${payload}; path=/; max-age=604800; SameSite=Lax`;
}

const DEMO_ACCOUNTS: Record<'customer' | 'manager' | 'admin', CompatUser> = {
  customer: {
    id: 'demo_customer_1',
    firstName: 'Aarav',
    lastName: 'Sharma',
    fullName: 'Aarav Sharma',
    username: 'aarav',
    imageUrl: '/assets/logo.jpg',
    primaryEmailAddress: { emailAddress: 'customer@roompapa.com' },
    emailAddresses: [{ emailAddress: 'customer@roompapa.com' }],
    publicMetadata: { role: 'customer' },
  },
  manager: {
    id: 'demo_manager_1',
    firstName: 'Rajeshwari',
    lastName: 'Hospitality',
    fullName: 'Rajeshwari Hospitality',
    username: 'manager',
    imageUrl: '/assets/logo.jpg',
    primaryEmailAddress: { emailAddress: 'manager@roompapa.com' },
    emailAddresses: [{ emailAddress: 'manager@roompapa.com' }],
    publicMetadata: { role: 'manager' },
  },
  admin: {
    id: 'demo_admin_1',
    firstName: 'Room Papa',
    lastName: 'Admin',
    fullName: 'Room Papa Admin',
    username: 'admin',
    imageUrl: '/assets/logo.jpg',
    primaryEmailAddress: { emailAddress: 'admin@roompapa.com' },
    emailAddresses: [{ emailAddress: 'admin@roompapa.com' }],
    publicMetadata: { role: 'admin' },
  },
};

export function ClerkProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<CompatUser | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [modal, setModal] = useState<AuthModalState>({ open: false, mode: 'signIn' });
  const [nameInput, setNameInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [roleInput, setRoleInput] = useState<'customer' | 'manager' | 'admin'>('customer');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CompatUser;
        setUser(parsed);
        setSessionCookie(parsed);
      }
    } catch {
      // Ignore storage errors
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const openSignIn = useCallback((options?: { redirectUrl?: string; afterSignInUrl?: string }) => {
    const pending = typeof window !== 'undefined' ? localStorage.getItem('pendingUserRole') : null;
    if (pending === 'manager' || pending === 'customer' || pending === 'admin') {
      setRoleInput(pending);
    }
    setModal({ open: true, mode: 'signIn', redirectUrl: options?.redirectUrl || options?.afterSignInUrl });
  }, []);

  const openSignUp = useCallback((options?: { redirectUrl?: string; afterSignUpUrl?: string }) => {
    const pending = typeof window !== 'undefined' ? localStorage.getItem('pendingUserRole') : null;
    if (pending === 'manager' || pending === 'customer' || pending === 'admin') {
      setRoleInput(pending);
    }
    setModal({ open: true, mode: 'signUp', redirectUrl: options?.redirectUrl || options?.afterSignUpUrl });
  }, []);

  const signOut = useCallback(async (options?: { redirectUrl?: string }) => {
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem('pendingUserRole');
    } catch {
      // Ignore
    }
    setSessionCookie(null);
    if (options?.redirectUrl && typeof window !== 'undefined') {
      window.location.href = options.redirectUrl;
    }
  }, []);

  const completeAuth = (nextUser: CompatUser) => {
    setUser(nextUser);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
    } catch {
      // Ignore
    }
    setSessionCookie(nextUser);
    setModal((prev) => ({ ...prev, open: false }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = emailInput.trim() || `${roleInput}@roompapa.com`;
    const parts = (nameInput.trim() || 'Guest User').split(/\s+/);
    const firstName = parts[0] || 'Guest';
    const lastName = parts.slice(1).join(' ') || '';
    const customUser: CompatUser = {
      id: `user_${trimmedEmail.toLowerCase().replace(/[^a-z0-9]/g, '_')}`,
      firstName,
      lastName,
      fullName: `${firstName} ${lastName}`.trim(),
      username: firstName.toLowerCase(),
      imageUrl: '/assets/logo.jpg',
      primaryEmailAddress: { emailAddress: trimmedEmail },
      emailAddresses: [{ emailAddress: trimmedEmail }],
      publicMetadata: { role: roleInput },
    };
    try {
      localStorage.setItem('pendingUserRole', roleInput);
    } catch {
      // Ignore
    }
    completeAuth(customUser);
  };

  const handleQuickDemo = (demoRole: 'customer' | 'manager' | 'admin') => {
    try {
      localStorage.removeItem('pendingUserRole');
    } catch {
      // Ignore
    }
    completeAuth(DEMO_ACCOUNTS[demoRole]);
  };

  return (
    <CompatAuthContext.Provider
      value={{
        isLoaded,
        isSignedIn: !!user,
        userId: user?.id ?? null,
        user,
        openSignIn,
        openSignUp,
        signOut,
      }}
    >
      {children}

      {modal.open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
          onClick={() => setModal((prev) => ({ ...prev, open: false }))}
        >
          <div
            className="bg-white text-gray-900 rounded-xl shadow-2xl w-full max-w-md overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#003c95] text-white px-6 py-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">
                  {modal.mode === 'signUp' ? 'Create your Room Papa account' : 'Sign in to Room Papa'}
                </h2>
                <p className="text-xs text-blue-100 mt-0.5">
                  Sign in instantly to book stays or manage properties
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModal((prev) => ({ ...prev, open: false }))}
                className="p-1 rounded-full hover:bg-white/10"
                aria-label="Close sign in dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
                  Quick Demo Sign-In
                </p>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => handleQuickDemo('customer')}
                    className="px-3 py-2 text-xs font-semibold rounded-md border border-[#003c95] text-[#003c95] hover:bg-[#003c95] hover:text-white transition-colors"
                  >
                    Customer
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickDemo('manager')}
                    className="px-3 py-2 text-xs font-semibold rounded-md border border-[#003c95] text-[#003c95] hover:bg-[#003c95] hover:text-white transition-colors"
                  >
                    Manager
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickDemo('admin')}
                    className="px-3 py-2 text-xs font-semibold rounded-md border border-[#003c95] text-[#003c95] hover:bg-[#003c95] hover:text-white transition-colors"
                  >
                    Admin
                  </button>
                </div>
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-gray-400">Or continue with email</span>
                </div>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="e.g. Priya Kapoor"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#003c95]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#003c95]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Account Type</label>
                  <select
                    value={roleInput}
                    onChange={(e) => setRoleInput(e.target.value as 'customer' | 'manager' | 'admin')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#003c95]"
                  >
                    <option value="customer">Customer (Book Stays)</option>
                    <option value="manager">Property Manager</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#003c95] text-white font-semibold py-2.5 rounded-md hover:bg-[#002d73] transition-colors text-sm mt-2"
                >
                  {modal.mode === 'signUp' ? 'Create Account' : 'Sign In'}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </CompatAuthContext.Provider>
  );
}

export type UseUserReturn =
  | { isLoaded: false; isSignedIn: undefined; user: undefined }
  | { isLoaded: true; isSignedIn: true; user: CompatUser }
  | { isLoaded: true; isSignedIn: false; user: null };

export function useUser(): UseUserReturn {
  const { isLoaded, isSignedIn, user } = useContext(CompatAuthContext);
  if (!isLoaded) {
    return { isLoaded: false, isSignedIn: undefined, user: undefined };
  }
  if (isSignedIn && user) {
    return { isLoaded: true, isSignedIn: true, user };
  }
  return { isLoaded: true, isSignedIn: false, user: null };
}

export function useAuth() {
  const { isLoaded, isSignedIn, userId, signOut } = useContext(CompatAuthContext);
  return { isLoaded, isSignedIn, userId, signOut };
}

export function useClerk() {
  const { openSignIn, openSignUp, signOut } = useContext(CompatAuthContext);
  return { openSignIn, openSignUp, signOut };
}

export function SignedIn({ children }: { children: React.ReactNode }) {
  const { isLoaded, isSignedIn } = useContext(CompatAuthContext);
  if (!isLoaded || !isSignedIn) return null;
  return <>{children}</>;
}

export function SignedOut({ children }: { children: React.ReactNode }) {
  const { isLoaded, isSignedIn } = useContext(CompatAuthContext);
  if (!isLoaded || isSignedIn) return null;
  return <>{children}</>;
}

export function UserButton({ afterSignOutUrl = '/' }: { afterSignOutUrl?: string }) {
  const { user, signOut } = useContext(CompatAuthContext);
  const [menuOpen, setMenuOpen] = useState(false);

  if (!user) return null;
  const initials = (user.firstName?.[0] || user.primaryEmailAddress?.emailAddress?.[0] || 'U').toUpperCase();

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        className="w-9 h-9 rounded-full bg-white text-[#003c95] font-bold flex items-center justify-center shadow hover:ring-2 hover:ring-white/60 transition"
        aria-label="User account menu"
      >
        {initials}
      </button>
      {menuOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-white text-gray-800 rounded-lg shadow-xl border border-gray-200 py-2 z-50">
          <div className="px-4 py-2 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <UserIcon className="w-4 h-4 text-[#003c95]" />
              <p className="text-sm font-semibold truncate">{user.fullName || 'User'}</p>
            </div>
            <p className="text-xs text-gray-500 truncate mt-0.5">
              {user.primaryEmailAddress?.emailAddress}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              signOut({ redirectUrl: afterSignOutUrl });
            }}
            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign out</span>
          </button>
        </div>
      )}
    </div>
  );
}
