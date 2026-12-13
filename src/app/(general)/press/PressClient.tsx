'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Copy, Check, Mail, MapPin, ChevronDown, ChevronUp } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/data/company';

interface PressRelease {
  id: string;
  date: string;
  category: 'Company News' | 'Destinations' | 'Partnerships';
  headline: string;
  summary: string;
  fullText: string[];
}

const PRESS_RELEASES: PressRelease[] = [
  {
    id: 'himachal-expansion',
    date: 'October 2026',
    category: 'Destinations',
    headline: 'Room Papa Expands Curated Mountain Stays Across Manali, Jibhi, Kasol, and Dharamshala',
    summary:
      'Travellers can now compare verified timber cottages, treehouses, and boutique mountain resorts across Himachal Pradesh with transparent meal-plan pricing.',
    fullText: [
      'Operating from its headquarters on Circuit House Road in Manali, Room Papa has added verified boutique cottages, heritage homestays, and mountain resorts across Kullu, Tirthan Valley, Parvati Valley, Shimla, and Dharamshala.',
      'Every listing includes verified property amenities, clear check-in and house rules, and transparent nightly rates across Room Only, Breakfast, and All Meals tiers.',
    ],
  },
  {
    id: 'gst-corporate-booking',
    date: 'August 2026',
    category: 'Company News',
    headline: 'Room Papa Introduces Streamlined GST Invoicing and Multi-Currency Switching for Travellers',
    summary:
      'Business travellers and international guests visiting India can now enter GST billing details during checkout and view stay pricing across major currencies.',
    fullText: [
      'Responding to growing corporate and workcation demand across Mumbai, Delhi, Bengaluru, and Himachal Pradesh, Room Papa now supports direct GST number and business name capture during reservation checkout.',
      'Paired with instant confirmation emails and secure Razorpay/UPI checkout, travellers receive compliant booking documentation immediately upon confirmation.',
    ],
  },
  {
    id: 'manager-portal',
    date: 'May 2026',
    category: 'Partnerships',
    headline: 'Dedicated Partner Manager Portal Launches for Independent Hoteliers and Homestay Hosts',
    summary:
      'Property owners can onboard listings, configure occupancy-based or entire-unit pricing, manage seasonal hikes, and track guest appointments from one dashboard.',
    fullText: [
      'Independent stays across India often rely on fragmented spreadsheets to manage seasonal tariffs and guest bookings. Room Papa’s Manager Portal provides end-to-end room category management, seasonal date availability controls, and direct booking notifications.',
      'Hosts interested in joining can sign up directly via the “List Your Property” option in the header or contact partner@roompapa.com.',
    ],
  },
  {
    id: 'best-price-promise',
    date: 'February 2026',
    category: 'Company News',
    headline: 'Room Papa Reaffirms Zero Hidden Fees and Best Price Guarantee Commitment',
    summary:
      'Every property displays clear nightly rates, service charges, and applicable taxes upfront before payment so guests book with complete confidence.',
    fullText: [
      'Room Papa’s Best Price Guarantee ensures travellers never overpay for verified stays. Guests receive itemized price breakdowns including room subtotal, service fees, and taxes prior to confirming their stay.',
    ],
  },
];

const CATEGORIES = ['All', 'Company News', 'Destinations', 'Partnerships'] as const;

export default function PressClient() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [expandedId, setExpandedId] = useState<string | null>(PRESS_RELEASES[0].id);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const filteredReleases =
    selectedCategory === 'All'
      ? PRESS_RELEASES
      : PRESS_RELEASES.filter((item) => item.category === selectedCategory);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.emails.partner);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Header */}
      <section className="bg-[#003c95] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <p className="text-sm text-blue-200 mb-3">Newsroom & Media Resources · Room Papa</p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-3xl text-balance">
            Press &amp; Company Announcements
          </h1>
          <p className="mt-4 text-base sm:text-lg text-blue-100 max-w-2xl leading-relaxed">
            Official updates, destination milestones, and brand guidelines for journalists, editorial partners, and hospitality publications covering Room Papa.
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Press Releases */}
          <div className="lg:col-span-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <h2 className="text-2xl font-bold text-slate-900">Latest Releases</h2>
              <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg self-start">
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      selectedCategory === category
                        ? 'bg-white text-[#003c95] shadow-sm font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {filteredReleases.map((release) => {
                const isExpanded = expandedId === release.id;
                return (
                  <article
                    key={release.id}
                    className="rounded-lg border border-slate-200 bg-white overflow-hidden"
                  >
                    <div className="p-6">
                      <p className="text-xs text-slate-500">
                        {release.category} · {release.date}
                      </p>
                      <h3 className="mt-1.5 text-xl font-bold text-slate-900 leading-snug">
                        {release.headline}
                      </h3>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                        {release.summary}
                      </p>

                      {isExpanded && (
                        <div className="mt-4 pt-4 border-t border-slate-100 space-y-3 text-sm text-slate-700 leading-relaxed">
                          {release.fullText.map((para, idx) => (
                            <p key={idx}>{para}</p>
                          ))}
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : release.id)}
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#003c95] hover:underline"
                      >
                        <span>{isExpanded ? 'Hide full note' : 'Read full announcement'}</span>
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Media Contact & Brand Kit Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-lg border border-slate-200 p-6 bg-slate-50">
              <h2 className="text-lg font-bold text-slate-900">Media Contact</h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                For interview requests, destination travel data, or press inquiries, contact our communications desk.
              </p>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-2 p-3 rounded-md bg-white border border-slate-200">
                  <a
                    href={`mailto:${COMPANY_INFO.emails.partner}`}
                    className="inline-flex items-center gap-2 font-semibold text-[#003c95] truncate"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span className="truncate">{COMPANY_INFO.emails.partner}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 px-2 py-1 rounded border border-slate-200 bg-slate-50 shrink-0"
                  >
                    {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <p className="flex items-start gap-2 text-xs text-slate-600">
                  <MapPin className="w-4 h-4 text-[#003c95] shrink-0 mt-0.5" />
                  <span>{COMPANY_INFO.address.full}</span>
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 p-6 bg-white">
              <h2 className="text-lg font-bold text-slate-900">Brand Assets &amp; Boilerplate</h2>
              <div className="mt-4 p-4 rounded-md bg-[#003c95] flex items-center justify-between">
                <Image
                  src="/assets/logo.jpg"
                  alt="Room Papa Official Logo"
                  width={72}
                  height={40}
                  className="rounded object-contain"
                />
                <div className="text-right text-xs text-blue-100">
                  <p className="font-semibold text-white">Primary Brand Blue</p>
                  <p className="font-mono mt-0.5">#003C95</p>
                </div>
              </div>
              <div className="mt-4 text-xs text-slate-600 leading-relaxed space-y-2">
                <p className="font-semibold text-slate-800">Official Boilerplate</p>
                <p>
                  Room Papa is an Indian accommodation and travel booking platform headquartered in Manali, Himachal Pradesh. Room Papa connects travellers with verified hotels, resorts, villas, cottages, apartments, and homestays across India with Best Price Guarantee, flexible cancellation policies, and 24/7 customer support.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
