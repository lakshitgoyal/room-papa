'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, ArrowRight, Mail, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/data/company';

interface CookiePreferences {
  essential: true;
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
  updatedAt?: string;
}

const STORAGE_KEY = 'rp_cookie_preferences_v1';

const DEFAULT_PREFERENCES: CookiePreferences = {
  essential: true,
  functional: true,
  analytics: true,
  marketing: false,
};

interface CookieCategoryRow {
  key: 'essential' | 'functional' | 'analytics' | 'marketing';
  name: string;
  examples: string;
  purpose: string;
  retention: string;
  required: boolean;
}

const COOKIE_CATEGORIES: CookieCategoryRow[] = [
  {
    key: 'essential',
    name: 'Strictly Necessary',
    examples: 'rp_auth_session, security & checkout state',
    purpose:
      'Keeps you signed in securely, routes bookings cleanly through checkout, and protects against unauthorized account access.',
    retention: 'Session / up to 7 days',
    required: true,
  },
  {
    key: 'functional',
    name: 'Functional & Preferences',
    examples: 'currency preference, recent searches, propertyBookingPreferences_v3, reservationData_v1',
    purpose:
      'Remembers your selected currency, recent destination searches, room selection drafts, and form inputs so you do not lose progress.',
    retention: 'Up to 30 days (local storage)',
    required: false,
  },
  {
    key: 'analytics',
    name: 'Analytics & Performance',
    examples: 'Page load timings, search filter diagnostics',
    purpose:
      'Helps our engineering team understand which Indian destinations and stay filters load slowly so we can improve reliability.',
    retention: 'Up to 90 days',
    required: false,
  },
  {
    key: 'marketing',
    name: 'Offers & Personalization',
    examples: 'Seasonal deal & weekend getaway relevance',
    purpose:
      'Tailors highlighted weekend deals, mountain escapes, and seasonal promotions across Room Papa to destinations you explore.',
    retention: 'Up to 90 days',
    required: false,
  },
];

const TOC_ITEMS = [
  { id: 'what-are-cookies', number: '01', title: 'What Are Cookies & Local Storage?' },
  { id: 'categories-table', number: '02', title: 'Categories We Use' },
  { id: 'manage-preferences', number: '03', title: 'Manage Your Preferences' },
  { id: 'browser-controls', number: '04', title: 'Browser-Level Controls' },
  { id: 'updates-contact', number: '05', title: 'Updates & Contact' },
];

export default function CookiesClient() {
  const [prefs, setPrefs] = useState<CookiePreferences>(DEFAULT_PREFERENCES);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
        setPrefs({
          essential: true,
          functional: typeof parsed.functional === 'boolean' ? parsed.functional : true,
          analytics: typeof parsed.analytics === 'boolean' ? parsed.analytics : true,
          marketing: typeof parsed.marketing === 'boolean' ? parsed.marketing : false,
          updatedAt: parsed.updatedAt,
        });
      }
    } catch {
      // Ignore storage read errors in restricted environments
    }
  }, []);

  const persistPreferences = (next: CookiePreferences, message: string) => {
    const payload: CookiePreferences = {
      ...next,
      essential: true,
      updatedAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };
    setPrefs(payload);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage write errors in restricted environments
    }
    setSavedNotice(message);
  };

  const toggleOptional = (key: 'functional' | 'analytics' | 'marketing') => {
    setSavedNotice(null);
    setPrefs((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSave = () => {
    persistPreferences(prefs, 'Your custom cookie preferences have been saved on this browser.');
  };

  const handleAcceptAll = () => {
    persistPreferences(
      { essential: true, functional: true, analytics: true, marketing: true },
      'All cookie categories have been enabled for this browser.'
    );
  };

  const handleEssentialOnly = () => {
    persistPreferences(
      { essential: true, functional: false, analytics: false, marketing: false },
      'Only strictly necessary cookies remain active on this browser.'
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header Banner */}
      <section className="bg-[#003c95] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-200">
            Legal · {COMPANY_INFO.name}
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            Cookie Policy &amp; Preferences
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-blue-100 leading-relaxed">
            Understand how Room Papa uses cookies and browser storage to keep sign-ins, search filters, currency preferences, and reservation drafts working smoothly—and control what you allow.
          </p>
          <p className="mt-5 text-sm text-blue-200 tabular-nums">
            Last updated: {COMPANY_INFO.legalLastUpdated} · Effective across India
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Sidebar */}
          <aside className="lg:col-span-3 lg:sticky lg:top-8 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                On This Page
              </h2>
              <nav aria-label="Cookie policy table of contents" className="mt-4 space-y-2">
                {TOC_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="flex items-baseline gap-2.5 text-sm text-slate-600 hover:text-[#003c95] transition-colors py-1"
                  >
                    <span className="text-xs font-medium text-slate-400 tabular-nums shrink-0">
                      {item.number}
                    </span>
                    <span className="leading-snug">{item.title}</span>
                  </a>
                ))}
              </nav>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Related Legal Policies
              </h2>
              <div className="mt-3 flex flex-col divide-y divide-slate-100">
                <Link
                  href="/terms"
                  className="py-2.5 flex items-center justify-between text-sm font-medium text-slate-700 hover:text-[#003c95] transition-colors"
                >
                  <span>Terms &amp; Conditions</span>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </Link>
                <Link
                  href="/privacy"
                  className="py-2.5 flex items-center justify-between text-sm font-medium text-slate-700 hover:text-[#003c95] transition-colors"
                >
                  <span>Privacy Policy</span>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </Link>
                <Link
                  href="/help"
                  className="pt-2.5 flex items-center justify-between text-sm font-medium text-slate-700 hover:text-[#003c95] transition-colors"
                >
                  <span>Help Center</span>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Content */}
          <div className="lg:col-span-9 space-y-8">
            {/* Section 01 */}
            <article
              id="what-are-cookies"
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 scroll-mt-8"
            >
              <div className="flex items-baseline gap-3">
                <span className="text-sm font-semibold text-[#003c95] tabular-nums">01.</span>
                <h2 className="text-xl font-semibold text-slate-900 tracking-tight">
                  What Are Cookies &amp; Local Storage?
                </h2>
              </div>
              <div className="mt-4 space-y-3.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                <p>
                  Cookies are small text files placed on your device by websites you visit. Alongside cookies, Room Papa also uses modern browser storage (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">localStorage</code>) to save non-sensitive convenience settings directly on your browser—such as your selected display currency, recent destination searches, and in-progress room booking drafts.
                </p>
                <p>
                  We never store payment card numbers, CVVs, or plain-text passwords in cookies or local storage.
                </p>
              </div>
            </article>

            {/* Section 02 — Structured Table */}
            <article
              id="categories-table"
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 scroll-mt-8"
            >
              <div className="flex items-baseline gap-3">
                <span className="text-sm font-semibold text-[#003c95] tabular-nums">02.</span>
                <h2 className="text-xl font-semibold text-slate-900 tracking-tight">
                  Categories We Use
                </h2>
              </div>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Below is a transparent breakdown of each cookie and local storage category used across Room Papa:
              </p>

              <div className="mt-6 overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider text-slate-600">
                        Category
                      </th>
                      <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider text-slate-600">
                        Examples
                      </th>
                      <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider text-slate-600">
                        Purpose
                      </th>
                      <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider text-slate-600">
                        Retention
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {COOKIE_CATEGORIES.map((row) => (
                      <tr key={row.key} className="align-top">
                        <td className="py-4 px-4 font-semibold text-slate-900 whitespace-nowrap">
                          {row.name}
                          <div className="mt-1 text-xs font-normal text-slate-500">
                            {row.required ? 'Always Active' : 'Optional'}
                          </div>
                        </td>
                        <td className="py-4 px-4 text-slate-600 min-w-[180px]">
                          {row.examples}
                        </td>
                        <td className="py-4 px-4 text-slate-600 leading-relaxed min-w-[240px]">
                          {row.purpose}
                        </td>
                        <td className="py-4 px-4 text-slate-600 whitespace-nowrap tabular-nums">
                          {row.retention}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>

            {/* Section 03 — Interactive Cookie Preferences Manager */}
            <article
              id="manage-preferences"
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 scroll-mt-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-sm font-semibold text-[#003c95] tabular-nums">03.</span>
                    <h2 className="text-xl font-semibold text-slate-900 tracking-tight">
                      Manage Your Cookie Preferences
                    </h2>
                  </div>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Choose which optional categories Room Papa may use on this browser. Strictly necessary cookies cannot be disabled because sign-in and checkout rely on them.
                  </p>
                </div>
                {prefs.updatedAt && (
                  <p className="text-xs text-slate-500 tabular-nums">
                    Last saved: {prefs.updatedAt}
                  </p>
                )}
              </div>

              <div className="mt-6 divide-y divide-slate-200 border border-slate-200 rounded-xl">
                {COOKIE_CATEGORIES.map((category) => {
                  const isEnabled =
                    category.key === 'essential' ? true : prefs[category.key];

                  return (
                    <div
                      key={category.key}
                      className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="pr-2">
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-semibold text-slate-900">
                            {category.name}
                          </h3>
                          {category.required && (
                            <span className="text-xs font-medium text-slate-500">
                              · Always on
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                          {category.purpose}
                        </p>
                      </div>

                      <div className="shrink-0 flex items-center gap-3">
                        <span className="text-xs font-medium text-slate-500 w-16 text-right">
                          {isEnabled ? 'Enabled' : 'Disabled'}
                        </span>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={isEnabled}
                          aria-label={`Toggle ${category.name} cookies`}
                          disabled={category.required}
                          onClick={() => {
                            if (category.key !== 'essential') {
                              toggleOptional(category.key);
                            }
                          }}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#003c95] focus:ring-offset-2 ${
                            category.required
                              ? 'bg-[#003c95]/60 cursor-not-allowed'
                              : isEnabled
                                ? 'bg-[#003c95] cursor-pointer'
                                : 'bg-slate-300 cursor-pointer'
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              isEnabled ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {savedNotice && (
                <div
                  role="status"
                  className="mt-5 flex items-center gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{savedNotice}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleSave}
                  className="px-5 py-2.5 rounded-lg bg-[#003c95] text-white text-sm font-medium hover:bg-[#002d73] transition-colors cursor-pointer"
                >
                  Save Preferences
                </button>
                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Accept All
                </button>
                <button
                  type="button"
                  onClick={handleEssentialOnly}
                  className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Essential Only
                </button>
              </div>
            </article>

            {/* Section 04 */}
            <article
              id="browser-controls"
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 scroll-mt-8"
            >
              <div className="flex items-baseline gap-3">
                <span className="text-sm font-semibold text-[#003c95] tabular-nums">04.</span>
                <h2 className="text-xl font-semibold text-slate-900 tracking-tight">
                  Browser-Level Controls
                </h2>
              </div>
              <div className="mt-4 space-y-3.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                <p>
                  In addition to the preference controls above, most web browsers (Chrome, Safari, Firefox, and Edge) let you view, block, or clear cookies and site data at any time through browser privacy settings.
                </p>
                <p>
                  Please note that clearing or blocking strictly necessary cookies will sign you out of your Room Papa account and clear unsaved reservation drafts.
                </p>
              </div>
            </article>

            {/* Section 05 */}
            <article
              id="updates-contact"
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 scroll-mt-8"
            >
              <div className="flex items-baseline gap-3">
                <span className="text-sm font-semibold text-[#003c95] tabular-nums">05.</span>
                <h2 className="text-xl font-semibold text-slate-900 tracking-tight">
                  Updates &amp; Contact
                </h2>
              </div>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                We may update this Cookie Policy whenever we introduce new booking tools or adjust storage technologies. If you have questions about how Room Papa handles browser data or privacy, contact our team directly.
              </p>

              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 text-sm text-slate-700">
                  <ShieldCheck className="w-5 h-5 text-[#003c95]" />
                  <span>
                    Questions? Email{' '}
                    <a
                      href={`mailto:${COMPANY_INFO.emails.support}`}
                      className="font-medium text-[#003c95] hover:underline"
                    >
                      {COMPANY_INFO.emails.support}
                    </a>
                  </span>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#003c95] hover:underline"
                >
                  <Mail className="w-4 h-4" />
                  Contact Us
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
