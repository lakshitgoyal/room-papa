'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, CheckCircle2, Send } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/data/company';

const INQUIRY_TYPES = [
  'Guest & Booking Support',
  'Cancellation or Date Change',
  'GST Invoice & Corporate Travel',
  'List Your Property (Partner)',
  'Press & General Inquiry',
] as const;

export default function ContactClient() {
  const [inquiryType, setInquiryType] = useState<(typeof INQUIRY_TYPES)[number]>('Guest & Booking Support');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [bookingRef, setBookingRef] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [ticketId, setTicketId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please enter your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please provide a valid email address.');
      return;
    }

    const generatedId = `RP-${Math.floor(100000 + Math.random() * 900000)}`;
    setError(null);
    setTicketId(generatedId);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setPhone('');
    setBookingRef('');
    setMessage('');
    setTicketId(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <section className="bg-[#003c95] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <p className="text-sm text-blue-200 mb-2">Customer Care &amp; Partner Desk · Manali HQ</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Contact Us</h1>
          <p className="mt-2 text-blue-100 max-w-2xl text-base">
            Have a question about an upcoming stay, need help with a booking, or want to partner with Room Papa? Our team responds promptly by phone and email.
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-lg border border-slate-200 p-6 sm:p-8">
            {ticketId ? (
              <div className="py-8 text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h2 className="mt-4 text-2xl font-bold text-slate-900">Message received</h2>
                <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="font-semibold text-slate-900">{name}</span>. Your{' '}
                  <span className="font-semibold text-slate-900">{inquiryType}</span> request has been logged under reference{' '}
                  <span className="font-mono font-semibold text-[#003c95]">{ticketId}</span>. Our team will respond to{' '}
                  <span className="font-semibold text-slate-900">{email}</span> shortly.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-2.5 text-sm font-semibold bg-[#003c95] text-white rounded-md hover:bg-[#002d73]"
                  >
                    Send Another Message
                  </button>
                  <Link
                    href="/help"
                    className="px-5 py-2.5 text-sm font-semibold border border-slate-300 text-slate-800 rounded-md hover:bg-slate-50"
                  >
                    Browse Help Center
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <h2 className="text-xl font-bold text-slate-900">Send us a message</h2>
                <p className="mt-1 text-sm text-slate-600">
                  Select a topic below so your request reaches the right desk immediately.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Inquiry Topic</label>
                    <div className="flex flex-wrap gap-1.5">
                      {INQUIRY_TYPES.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setInquiryType(type)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                            inquiryType === type
                              ? 'bg-[#003c95] text-white border-[#003c95]'
                              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {error && (
                    <div className="p-3 rounded-md bg-red-50 border border-red-200 text-sm text-red-700">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-medium text-slate-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Aarav Sharma"
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#003c95]"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-medium text-slate-700 mb-1">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#003c95]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-phone" className="block text-sm font-medium text-slate-700 mb-1">
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#003c95]"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-ref" className="block text-sm font-medium text-slate-700 mb-1">
                        Booking ID (Optional)
                      </label>
                      <input
                        id="contact-ref"
                        type="text"
                        value={bookingRef}
                        onChange={(e) => setBookingRef(e.target.value)}
                        placeholder="e.g., RP-2026-4821"
                        className="w-full px-3.5 py-2.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#003c95]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700 mb-1">
                      How can we help? *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your dates, property name, or question so we can assist you faster..."
                      className="w-full px-3.5 py-2.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#003c95]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-[#003c95] text-white font-semibold px-6 py-3 rounded-md hover:bg-[#002d73] transition-colors text-sm w-full sm:w-auto"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Direct Contact Details Sidebar */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-lg border border-slate-200 p-6">
              <h2 className="text-lg font-bold text-slate-900">Contact &amp; Headquarters</h2>
              <div className="mt-5 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#003c95] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900">Office Location</p>
                    <p className="text-slate-600 mt-0.5 leading-relaxed">
                      {COMPANY_INFO.address.full}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#003c95] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900">Customer Care Numbers</p>
                    <div className="mt-1 space-y-1">
                      {COMPANY_INFO.phones.map((num) => (
                        <a
                          key={num}
                          href={`tel:${num}`}
                          className="block text-[#003c95] font-medium hover:underline tabular-nums"
                        >
                          {num}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#003c95] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900">Email Channels</p>
                    <ul className="mt-1 space-y-1.5">
                      <li>
                        <a href={`mailto:${COMPANY_INFO.emails.support}`} className="text-[#003c95] font-medium hover:underline">
                          {COMPANY_INFO.emails.support}
                        </a>
                        <span className="text-xs text-slate-500 ml-1.5">(Support &amp; Help)</span>
                      </li>
                      <li>
                        <a href={`mailto:${COMPANY_INFO.emails.partner}`} className="text-[#003c95] font-medium hover:underline">
                          {COMPANY_INFO.emails.partner}
                        </a>
                        <span className="text-xs text-slate-500 ml-1.5">(Partner Inquiries)</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#003c95] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900">Support Availability</p>
                    <p className="text-slate-600 mt-0.5">
                      24/7 phone assistance for active bookings · Email replies typically within 4 business hours.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-slate-200 p-6">
              <h3 className="text-base font-bold text-slate-900">Looking for a quick answer?</h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                Check our self-service guides for instant answers on cancellations, meal plans, and GST invoices.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link href="/faq" className="text-sm font-semibold text-[#003c95] hover:underline">
                  Read FAQs
                </Link>
                <span className="text-slate-300">·</span>
                <Link href="/help" className="text-sm font-semibold text-[#003c95] hover:underline">
                  Visit Help Center
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
