'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, ChevronDown, ChevronUp, Phone, Mail } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/data/company';

interface FaqEntry {
  id: string;
  category: 'Bookings' | 'Cancellations & Refunds' | 'Payments & GST' | 'Stays & Check-in' | 'For Property Hosts';
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqEntry[] = [
  {
    id: 'confirm-instant',
    category: 'Bookings',
    question: 'Do I receive instant confirmation after booking on Room Papa?',
    answer:
      'Yes. As soon as your reservation is completed, your booking confirmation is generated immediately, emailed to the address you entered at checkout, and saved under "My Bookings" in your account.',
  },
  {
    id: 'meal-plans',
    category: 'Bookings',
    question: 'What meal plans can I choose when reserving a room?',
    answer:
      'On every property detail page, you can switch between Room Only, Breakfast included, and All Meals (breakfast and dinner) to compare exact nightly prices before selecting your rooms.',
  },
  {
    id: 'entire-unit-vs-room',
    category: 'Bookings',
    question: 'Can I book an entire villa or cottage instead of individual rooms?',
    answer:
      'Yes. Eligible villas, cottages, and homestays offer both "Book by Occupancy" (individual rooms) and "Book the Entire Unit/Property" options directly in the room selector.',
  },
  {
    id: 'best-price-guarantee',
    category: 'Bookings',
    question: 'How does Room Papa’s Best Price Guarantee work?',
    answer:
      'If you find a lower publicly available price for the identical property, dates, room type, meal plan, and cancellation terms within 24 hours of booking, send the details to help@roompapa.com and we will match it.',
  },
  {
    id: 'how-to-cancel',
    category: 'Cancellations & Refunds',
    question: 'How do I cancel my booking?',
    answer:
      'Sign in to your account, open "My Bookings", select your upcoming reservation, and choose "Cancel Booking". Cancellation terms vary by rate plan—properties marked "Free Cancellation" allow 100% refunds up to the deadline shown on your confirmation.',
  },
  {
    id: 'refund-timeline',
    category: 'Cancellations & Refunds',
    question: 'How long does it take to receive a refund after cancellation?',
    answer:
      'Approved refunds are processed immediately by Room Papa and typically appear in your original UPI account, bank account, or credit/debit card within 5 to 7 business days depending on your bank.',
  },
  {
    id: 'change-dates',
    category: 'Cancellations & Refunds',
    question: 'Can I modify the check-in or check-out dates of an existing booking?',
    answer:
      'Date modifications depend on property availability and rate rules. If your booking has Free Cancellation, you can cancel and rebook the new dates. Otherwise, call our support team at +91 97367 44322 with your Booking ID and we will coordinate with the host.',
  },
  {
    id: 'payment-methods',
    category: 'Payments & GST',
    question: 'What payment methods are accepted on Room Papa?',
    answer:
      'We support secure online payments in INR via UPI, Visa, MasterCard, RuPay credit and debit cards, and major Indian net banking options through Razorpay. Select properties also offer "Pay at Property" with no prepayment needed.',
  },
  {
    id: 'gst-invoice',
    category: 'Payments & GST',
    question: 'Can I get a GST invoice for corporate or business travel?',
    answer:
      'Yes. During checkout, select "Yes" under "Are you traveling for work?" and enter your GST Number and Company Name. For post-checkout GST invoice assistance, write to help@roompapa.com with your Booking ID.',
  },
  {
    id: 'currency-switch',
    category: 'Payments & GST',
    question: 'Can international travellers view prices in currencies other than INR?',
    answer:
      'Yes. Use the currency switcher in the top header to browse stay pricing in your preferred currency while final Indian hotel settlements are clearly itemized prior to checkout.',
  },
  {
    id: 'id-proof',
    category: 'Stays & Check-in',
    question: 'What documents do I need to carry at check-in?',
    answer:
      'All adult guests must present a valid government-issued photo ID (such as Aadhaar Card, Passport, Driving Licence, or Voter ID) along with your Room Papa booking confirmation.',
  },
  {
    id: 'pets-and-rules',
    category: 'Stays & Check-in',
    question: 'How do I check if a property is pet-friendly or family-friendly?',
    answer:
      'Use the search filters (Pet Friendly, Family Friendly, Free Breakfast, Pool) on the Search page, and always review the "House Rules" section on each property page for check-in/check-out times, smoking, and pet policies.',
  },
  {
    id: 'list-property',
    category: 'For Property Hosts',
    question: 'How can I list my hotel, cottage, or homestay on Room Papa?',
    answer:
      'Click "List Your Property" in the navigation bar to create a Property Manager account, or email partner@roompapa.com. Once verified by our team, you can add listings, room categories, photos, and seasonal rates directly from your Manager Dashboard.',
  },
  {
    id: 'host-payouts',
    category: 'For Property Hosts',
    question: 'Where do property managers update bank and payout details?',
    answer:
      'Approved hosts can update their contact information, property address, and bank account / IFSC details anytime under "Profile Activity" in the Manager Portal.',
  },
];

const CATEGORIES = [
  'All',
  'Bookings',
  'Cancellations & Refunds',
  'Payments & GST',
  'Stays & Check-in',
  'For Property Hosts',
] as const;

export default function FaqClient() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({ 'confirm-instant': true });

  const filteredFaqs = useMemo(() => {
    return FAQ_ITEMS.filter((item) => {
      const matchesCat = category === 'All' || item.category === category;
      if (!matchesCat) return false;
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [category, search]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allExpanded = filteredFaqs.length > 0 && filteredFaqs.every((item) => openIds[item.id]);

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIds({});
    } else {
      const next: Record<string, boolean> = {};
      filteredFaqs.forEach((item) => {
        next[item.id] = true;
      });
      setOpenIds(next);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <section className="bg-[#003c95] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <p className="text-sm text-blue-200 mb-2">Room Papa Support · Quick Answers</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Frequently Asked Questions</h1>
          <p className="mt-2 text-blue-100 max-w-2xl text-base">
            Clear answers on reservations, meal plans, cancellations, GST invoicing, and hosting on Room Papa.
          </p>

          <div className="mt-6 max-w-2xl relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search questions (e.g., refund, UPI, GST, pets, list property)..."
              className="w-full pl-11 pr-4 py-3 rounded-md bg-white text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Category Sidebar */}
          <aside className="lg:col-span-3 space-y-6">
            <div className="bg-white rounded-lg border border-slate-200 p-5">
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider pb-3 border-b border-slate-200">
                Categories
              </h2>
              <ul className="mt-3 space-y-1">
                {CATEGORIES.map((cat) => {
                  const count =
                    cat === 'All'
                      ? FAQ_ITEMS.length
                      : FAQ_ITEMS.filter((i) => i.category === cat).length;
                  return (
                    <li key={cat}>
                      <button
                        type="button"
                        onClick={() => setCategory(cat)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm transition-colors ${
                          category === cat
                            ? 'bg-blue-50 text-[#003c95] font-semibold'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span>{cat}</span>
                        <span className="text-xs text-slate-500 tabular-nums">{count}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="bg-white rounded-lg border border-slate-200 p-5">
              <h2 className="text-sm font-bold text-slate-900">Need personal assistance?</h2>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                Our Manali customer care team is available 24/7.
              </p>
              <div className="mt-4 space-y-2 text-xs">
                <a
                  href={`tel:${COMPANY_INFO.phones[0]}`}
                  className="flex items-center gap-2 text-[#003c95] font-semibold hover:underline"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{COMPANY_INFO.phones[0]}</span>
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.emails.support}`}
                  className="flex items-center gap-2 text-[#003c95] font-semibold hover:underline"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{COMPANY_INFO.emails.support}</span>
                </a>
              </div>
              <Link
                href="/contact"
                className="mt-4 block text-center bg-[#003c95] text-white text-xs font-semibold py-2.5 px-4 rounded-md hover:bg-[#002d73]"
              >
                Contact Support Team
              </Link>
            </div>
          </aside>

          {/* Accordion List */}
          <section className="lg:col-span-9">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-slate-600 tabular-nums">
                Showing {filteredFaqs.length} {filteredFaqs.length === 1 ? 'question' : 'questions'}
              </p>
              {filteredFaqs.length > 0 && (
                <button
                  type="button"
                  onClick={toggleAll}
                  className="text-xs font-semibold text-[#003c95] hover:underline"
                >
                  {allExpanded ? 'Collapse all' : 'Expand all'}
                </button>
              )}
            </div>

            {filteredFaqs.length === 0 ? (
              <div className="bg-white rounded-lg border border-slate-200 p-10 text-center">
                <h2 className="text-lg font-bold text-slate-900">No matching questions found</h2>
                <p className="mt-1 text-sm text-slate-600">
                  Try another search term or contact our support desk directly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setCategory('All');
                  }}
                  className="mt-4 px-4 py-2 text-sm font-semibold border border-slate-300 rounded-md hover:bg-slate-50"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredFaqs.map((item) => {
                  const isOpen = !!openIds[item.id];
                  return (
                    <div
                      key={item.id}
                      className="bg-white rounded-lg border border-slate-200 overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-slate-50 transition-colors"
                      >
                        <div>
                          <p className="text-xs text-slate-500">{item.category}</p>
                          <p className="mt-0.5 text-base font-semibold text-slate-900">
                            {item.question}
                          </p>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="w-5 h-5 text-[#003c95] shrink-0" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 pt-2 border-t border-slate-100 text-sm text-slate-700 leading-relaxed">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
