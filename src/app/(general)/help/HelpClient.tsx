'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, Phone, Mail, MapPin, ArrowRight, ChevronRight } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/data/company';

interface HelpArticle {
  id: string;
  topic: string;
  title: string;
  summary: string;
  steps: string[];
}

const HELP_ARTICLES: HelpArticle[] = [
  {
    id: 'manage-booking',
    topic: 'Bookings & Stays',
    title: 'How to view your booking confirmation and stay details',
    summary: 'Access your confirmation number, check-in timings, meal plan, and property address anytime.',
    steps: [
      'Sign in to your Room Papa account from the top navigation bar.',
      'Open "My Bookings" from the header menu to see upcoming and past reservations.',
      'Select your reservation to inspect room categories, meal plans, and check-in rules, or check the confirmation email sent at checkout.',
    ],
  },
  {
    id: 'cancel-booking',
    topic: 'Cancellations & Refunds',
    title: 'Cancelling a booking and understanding refund timelines',
    summary: 'Free cancellation applies within the property policy window shown on your confirmation.',
    steps: [
      'Go to "My Bookings" and locate the active reservation you wish to cancel.',
      'Review the property cancellation policy (Free Cancellation, Flexible, Moderate, or Non-Refundable).',
      'Click "Cancel Booking" and confirm. Eligible refunds are initiated back to your original payment method (UPI, card, or net banking) within 5–7 business days.',
    ],
  },
  {
    id: 'date-changes',
    topic: 'Bookings & Stays',
    title: 'Changing check-in dates, guest counts, or meal plans',
    summary: 'Adjusting room occupancy or stay dates depends on live room category availability.',
    steps: [
      'Check if your booking qualifies for free cancellation; if so, you may cancel and rebook the updated dates directly on the property page.',
      'For partially refundable bookings or adding extra beds/children, call our 24/7 desk at +91 97367 44322 with your Booking ID.',
      'Our team will coordinate directly with the property manager and confirm any tariff difference.',
    ],
  },
  {
    id: 'payments-gst',
    topic: 'Payments & GST',
    title: 'Accepted payment methods and requesting a GST invoice',
    summary: 'Pay securely in INR via UPI, credit/debit cards, or net banking, and capture business GST details during checkout.',
    steps: [
      'During reservation checkout, select "Yes" under "Are you traveling for work?" to enter your GST Number and Business/Company Name.',
      'Complete payment using Razorpay (UPI, Visa, MasterCard, RuPay, or Net Banking) or select eligible "Pay at Property" stays where offered.',
      'Need a copy of your GST invoice after checkout? Email help@roompapa.com with your Booking ID and GSTIN.',
    ],
  },
  {
    id: 'best-price',
    topic: 'Payments & GST',
    title: 'How the Room Papa Best Price Guarantee works',
    summary: 'Found a lower publicly available rate for the exact same room and meal plan? We will match it.',
    steps: [
      'Ensure the competing rate matches the same property, check-in/check-out dates, room category, guest count, meal plan, and cancellation policy.',
      'Send a screenshot and link of the lower rate to help@roompapa.com within 24 hours of booking.',
      'Once verified by our Manali support team, we adjust your booking or refund the difference.',
    ],
  },
  {
    id: 'checkin-rules',
    topic: 'Check-in & House Rules',
    title: 'ID requirements, early check-in, and special requests',
    summary: 'What to carry on arrival and how to communicate arrival times or airport shuttle requests.',
    steps: [
      'All adult guests must carry a valid government-issued photo ID (Aadhaar, Passport, Driving Licence, or Voter ID) at check-in.',
      'Add your estimated arrival time, airport shuttle request, or request for adjoining rooms on the reservation form.',
      'Review property-specific policies on smoking, pets, and quiet hours in the House Rules section of each property listing.',
    ],
  },
  {
    id: 'host-onboarding',
    topic: 'Property Partners',
    title: 'Listing your hotel, resort, villa, or homestay on Room Papa',
    summary: 'Join verified hosts across India and manage rooms, seasonal pricing, and bookings from one dashboard.',
    steps: [
      'Click "List Your Property" in the top header to create a Property Manager account.',
      'Complete your profile, contact details, and payout bank details in the Manager Portal.',
      'Once approved by our onboarding team, add your properties, room categories, meal plans, and seasonal availability—or write to partner@roompapa.com for guided onboarding.',
    ],
  },
  {
    id: 'account-security',
    topic: 'Account & Security',
    title: 'Protecting your Room Papa account and payment privacy',
    summary: 'How we safeguard personal details, booking records, and payment transactions.',
    steps: [
      'Payments are processed over encrypted Razorpay payment gateways; Room Papa never stores your full card number or CVV.',
      'Never share OTPs or payment links outside official roompapa.com checkout pages.',
      'For privacy or data deletion requests, review our Privacy Policy or email help@roompapa.com.',
    ],
  },
];

const TOPICS = [
  'All Topics',
  'Bookings & Stays',
  'Cancellations & Refunds',
  'Payments & GST',
  'Check-in & House Rules',
  'Property Partners',
  'Account & Security',
] as const;

export default function HelpClient() {
  const [query, setQuery] = useState('');
  const [activeTopic, setActiveTopic] = useState<(typeof TOPICS)[number]>('All Topics');
  const [selectedArticleId, setSelectedArticleId] = useState<string>(HELP_ARTICLES[0].id);

  const filteredArticles = useMemo(() => {
    return HELP_ARTICLES.filter((article) => {
      const matchesTopic = activeTopic === 'All Topics' || article.topic === activeTopic;
      if (!matchesTopic) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        article.title.toLowerCase().includes(q) ||
        article.summary.toLowerCase().includes(q) ||
        article.topic.toLowerCase().includes(q) ||
        article.steps.some((step) => step.toLowerCase().includes(q))
      );
    });
  }, [activeTopic, query]);

  const activeArticle =
    filteredArticles.find((a) => a.id === selectedArticleId) || filteredArticles[0] || null;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Hero & Search */}
      <section className="bg-[#003c95] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <p className="text-sm text-blue-200 mb-2">Room Papa Support · Available 24/7</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Help Center</h1>
          <p className="mt-2 text-blue-100 max-w-2xl text-base">
            Step-by-step guides for bookings, cancellations, GST invoices, check-ins, and listing your property.
          </p>

          <div className="mt-6 max-w-2xl relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search help guides (e.g., cancellation, GST invoice, check-in, host)..."
              className="w-full pl-11 pr-4 py-3 rounded-md bg-white text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Topic Filter Bar */}
        <div className="flex flex-wrap gap-1.5 p-1 bg-white border border-slate-200 rounded-lg mb-8">
          {TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => setActiveTopic(topic)}
              className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeTopic === topic
                  ? 'bg-[#003c95] text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>

        {/* Two-column Guides Layout */}
        {filteredArticles.length === 0 ? (
          <div className="bg-white rounded-lg border border-slate-200 p-10 text-center">
            <h2 className="text-lg font-bold text-slate-900">No guides matched &ldquo;{query}&rdquo;</h2>
            <p className="text-sm text-slate-600 mt-1">
              Try a different keyword or reach out directly to our support team.
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveTopic('All Topics');
                }}
                className="px-4 py-2 text-sm font-semibold border border-slate-300 rounded-md hover:bg-slate-50"
              >
                Reset Search
              </button>
              <Link
                href="/contact"
                className="px-4 py-2 text-sm font-semibold bg-[#003c95] text-white rounded-md hover:bg-[#002d73]"
              >
                Contact Support
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Guide Selector List */}
            <div className="lg:col-span-5 bg-white rounded-lg border border-slate-200 divide-y divide-slate-200">
              {filteredArticles.map((article) => {
                const isSelected = activeArticle?.id === article.id;
                return (
                  <button
                    key={article.id}
                    type="button"
                    onClick={() => setSelectedArticleId(article.id)}
                    className={`w-full text-left p-4 sm:p-5 flex items-start justify-between gap-3 transition-colors ${
                      isSelected ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div>
                      <p className="text-xs text-slate-500">{article.topic}</p>
                      <p
                        className={`mt-1 text-sm sm:text-base font-semibold ${
                          isSelected ? 'text-[#003c95]' : 'text-slate-900'
                        }`}
                      >
                        {article.title}
                      </p>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 mt-1 shrink-0 ${
                        isSelected ? 'text-[#003c95]' : 'text-slate-400'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Article Detail */}
            {activeArticle && (
              <article className="lg:col-span-7 bg-white rounded-lg border border-slate-200 p-6 sm:p-8">
                <p className="text-xs font-medium text-[#003c95]">{activeArticle.topic}</p>
                <h2 className="mt-1.5 text-2xl font-bold text-slate-900">{activeArticle.title}</h2>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {activeArticle.summary}
                </p>

                <ol className="mt-6 space-y-4">
                  {activeArticle.steps.map((step, index) => (
                    <li key={index} className="flex items-start gap-3.5 text-sm sm:text-base text-slate-700">
                      <span className="w-6 h-6 rounded-md bg-slate-100 text-[#003c95] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                        {index + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>

                <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-sm text-slate-600">
                    Still have questions? Browse our{' '}
                    <Link href="/faq" className="text-[#003c95] font-semibold hover:underline">
                      full FAQ
                    </Link>{' '}
                    or message us directly.
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 bg-[#003c95] text-white text-sm font-semibold px-4 py-2 rounded-md hover:bg-[#002d73] whitespace-nowrap"
                  >
                    <span>Contact Us</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            )}
          </div>
        )}

        {/* Direct Support Channels */}
        <section className="mt-12 bg-white rounded-lg border border-slate-200 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-slate-900">Direct Support Channels</h2>
          <p className="text-sm text-slate-600 mt-1">
            Reach our Manali customer care desk directly for urgent check-in or booking support.
          </p>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 rounded-md bg-slate-50 border border-slate-200">
              <p className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#003c95]" />
                <span>Customer Care Phones</span>
              </p>
              <div className="mt-2.5 space-y-1 text-sm">
                {COMPANY_INFO.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone}`}
                    className="block text-[#003c95] font-medium hover:underline"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-md bg-slate-50 border border-slate-200">
              <p className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#003c95]" />
                <span>Email Support</span>
              </p>
              <div className="mt-2.5 space-y-1.5 text-sm">
                <p>
                  <a href={`mailto:${COMPANY_INFO.emails.support}`} className="text-[#003c95] font-medium hover:underline">
                    {COMPANY_INFO.emails.support}
                  </a>
                  <span className="block text-xs text-slate-500">Guest bookings &amp; refunds</span>
                </p>
                <p>
                  <a href={`mailto:${COMPANY_INFO.emails.partner}`} className="text-[#003c95] font-medium hover:underline">
                    {COMPANY_INFO.emails.partner}
                  </a>
                  <span className="block text-xs text-slate-500">Property partner inquiries</span>
                </p>
              </div>
            </div>

            <div className="p-4 rounded-md bg-slate-50 border border-slate-200">
              <p className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#003c95]" />
                <span>Headquarters</span>
              </p>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                {COMPANY_INFO.address.full}
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
