import type { Metadata } from 'next';
import Link from 'next/link';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/data/company';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Read the Room Papa Terms & Conditions covering bookings, Best Price Guarantee, payments, GST invoicing, cancellations, guest house rules, and property partner obligations across India.',
};

interface LegalSection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: 'acceptance',
    number: '01',
    title: 'Acceptance of Terms',
    paragraphs: [
      `Welcome to ${COMPANY_INFO.name}. By accessing or using ${COMPANY_INFO.siteUrl}, creating an account, searching for accommodations, submitting a reservation, or listing a property as a host or manager, you agree to be bound by these Terms & Conditions and our Privacy Policy and Cookie Policy.`,
      'If you are booking on behalf of other travellers or a business entity, you confirm that you have authority to accept these terms on their behalf and to share accurate guest details.',
    ],
  },
  {
    id: 'platform-role',
    number: '02',
    title: 'Platform Role & Services',
    paragraphs: [
      `${COMPANY_INFO.name} operates an online travel and accommodation marketplace connecting guests with verified hotels, apartments, villas, resorts, cottages, homestays, hostels, and curated travel experiences across India—from Himalayan hill towns like Manali, Old Manali, Jibhi, Kasol, Shimla, and Dharamshala to major leisure and business destinations including Jaipur, Goa, Delhi, Mumbai, Udaipur, and Kerala.`,
      'When you complete a booking on Room Papa, you enter into a direct stay contract with the respective property or travel provider. Room Papa facilitates discovery, live tariff display, payment collection where applicable, booking confirmations, and 24/7 customer assistance.',
    ],
  },
  {
    id: 'bookings-pricing',
    number: '03',
    title: 'Bookings, Pricing & Best Price Guarantee',
    paragraphs: [
      'Room rates are displayed per night or per unit based on the occupancy model selected (per-occupancy or entire-unit pricing) and your chosen meal plan (such as Room Only, Breakfast Included, or All Meals). Applicable taxes and service charges are shown transparently prior to checkout.',
      'All confirmed bookings are subject to availability and the room category, guest count, and dates shown on your confirmation summary. Currency conversions displayed via our currency switcher are indicative; final settlement is processed in Indian Rupees (INR) unless explicitly stated otherwise.',
    ],
    bullets: [
      'Best Price Guarantee: If you find a lower publicly available rate on another platform for the exact same property, check-in/check-out dates, room category, guest count, meal plan, and cancellation terms within 24 hours of booking, send a verifiable screenshot and link to help@roompapa.com so our team can verify and match the difference.',
      'Promotional discounts, weekend deals, and seasonal offers apply only to eligible properties and dates and cannot be combined unless explicitly stated.',
    ],
  },
  {
    id: 'payments-gst',
    number: '04',
    title: 'Payments, Taxes & GST Invoicing',
    paragraphs: [
      'Online payments on Room Papa are processed securely through Razorpay, supporting UPI, credit and debit cards (Visa, MasterCard, RuPay), and Net Banking. Select properties also offer a "Pay at Property" option where payment is settled directly at check-in according to the property policy.',
      'For business and corporate travellers, you may enter your GSTIN and Business/Company Name on the reservation form during checkout so that compliant GST tax invoices can be issued for eligible bookings. Guests are responsible for ensuring the accuracy of submitted GST details before checkout.',
    ],
  },
  {
    id: 'cancellations-refunds',
    number: '05',
    title: 'Cancellations, Modifications & Refunds',
    paragraphs: [
      'Each listing displays its specific cancellation policy—such as Free Cancellation, Flexible, Moderate, or Non-Refundable—before you confirm payment. Please review the applicable deadline carefully prior to completing your reservation.',
    ],
    bullets: [
      'Free Cancellation bookings cancelled before the stated cut-off time qualify for a full refund with zero cancellation fees.',
      'Date changes, room upgrades, extra-bed additions, or meal-plan revisions are subject to property availability and any resulting tariff difference.',
      'Approved refunds are initiated to your original payment method (UPI, card, or bank account) and typically reflect within 5 to 7 business days, depending on your bank or payment provider.',
      'No-shows or early check-outs are governed by the booked property’s policy and may incur up to 100% of the reserved stay amount.',
    ],
  },
  {
    id: 'guest-responsibilities',
    number: '06',
    title: 'Guest Responsibilities & House Rules',
    paragraphs: [
      'Guests agree to abide by the check-in/check-out timings, occupancy limits, smoking rules, pet policies, and quiet hours published in the House Rules section of each property listing.',
    ],
    bullets: [
      'Valid Government ID: In compliance with Indian hospitality regulations, all adult guests must present an original government-issued photo ID (Aadhaar, Passport, Driving Licence, or Voter ID) at check-in. Local ID acceptance is subject to individual property rules.',
      'Property Care: Guests are responsible for reasonable care of the accommodation and may be charged directly by the property for intentional damage, missing items, or unauthorized extra guests.',
      'Special Requests: Requests such as early check-in, late check-out, airport shuttles, or adjoining rooms are forwarded to the property and fulfilled subject to availability.',
    ],
  },
  {
    id: 'host-obligations',
    number: '07',
    title: 'Property Manager & Host Obligations',
    paragraphs: [
      'Property owners and managers who register via the "List Your Property" portal agree to provide accurate descriptions, authentic photographs, up-to-date room inventory, honest pricing, and timely fulfilment of every confirmed Room Papa reservation.',
      'Hosts must maintain all statutory licences, safety standards, and local municipal or tourism registrations required to operate accommodations in their jurisdiction, and must keep payout bank details accurate in the Manager Portal. Room Papa reserves the right to suspend listings that receive repeated verified guest complaints or misrepresent amenities.',
    ],
  },
  {
    id: 'intellectual-property',
    number: '08',
    title: 'Intellectual Property & Acceptable Use',
    paragraphs: [
      'All content, branding, logos, design layouts, text, software code, and curated destination guides on Room Papa are the intellectual property of Room Papa or its licensors. You may not scrape, reproduce, mirror, or commercially exploit platform listings, tariffs, or media without prior written consent.',
      'Automated bots, fraudulent bookings, abusive reviews, or attempts to bypass platform security or payment safeguards are strictly prohibited and may result in immediate account termination.',
    ],
  },
  {
    id: 'liability',
    number: '09',
    title: 'Disclaimers & Limitation of Liability',
    paragraphs: [
      'While Room Papa verifies listings and partners with trusted hospitality operators across India, individual properties remain independently responsible for on-site maintenance, utilities, food safety, and local transport conditions—particularly in mountain or remote regions subject to weather or road advisories.',
      'To the maximum extent permitted under applicable Indian law, Room Papa’s total aggregate liability arising out of or relating to any booking shall not exceed the total booking fee paid by you to Room Papa for the specific reservation giving rise to the claim. Room Papa is not liable for indirect, incidental, or consequential damages or force majeure events including natural calamities, severe weather, strikes, or government travel restrictions.',
    ],
  },
  {
    id: 'governing-law',
    number: '10',
    title: 'Governing Law & Dispute Resolution',
    paragraphs: [
      'These Terms & Conditions are governed by and construed in accordance with the laws of India. We encourage guests and property partners to first contact our customer support desk so we can resolve any concern promptly and amicably.',
      `Any unresolved legal disputes shall be subject to the exclusive jurisdiction of the competent courts located in ${COMPANY_INFO.address.district}, ${COMPANY_INFO.address.state}, India.`,
    ],
  },
  {
    id: 'contact',
    number: '11',
    title: 'Contact & Notices',
    paragraphs: [
      'We may update these Terms & Conditions periodically to reflect operational, legal, or regulatory updates. Continued use of Room Papa after changes are published constitutes acceptance of the revised terms.',
      `If you have questions regarding these Terms & Conditions, please contact our team at ${COMPANY_INFO.emails.support} or write to our Manali headquarters listed below.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header Banner */}
      <section className="bg-[#003c95] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-200">
            Legal · {COMPANY_INFO.name}
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            Terms &amp; Conditions
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-blue-100 leading-relaxed">
            Clear terms governing reservations, pricing, cancellations, guest conduct, and property partnerships across India on Room Papa.
          </p>
          <p className="mt-5 text-sm text-blue-200 tabular-nums">
            Last updated: {COMPANY_INFO.legalLastUpdated} · Effective across India
          </p>
        </div>
      </section>

      {/* Main Editorial Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Left Sidebar */}
          <aside className="lg:col-span-3 lg:sticky lg:top-8 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                On This Page
              </h2>
              <nav aria-label="Terms table of contents" className="mt-4 space-y-2">
                {TERMS_SECTIONS.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="flex items-baseline gap-2.5 text-sm text-slate-600 hover:text-[#003c95] transition-colors py-1"
                  >
                    <span className="text-xs font-medium text-slate-400 tabular-nums shrink-0">
                      {section.number}
                    </span>
                    <span className="leading-snug">{section.title}</span>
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
                  href="/privacy"
                  className="py-2.5 flex items-center justify-between text-sm font-medium text-slate-700 hover:text-[#003c95] transition-colors"
                >
                  <span>Privacy Policy</span>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </Link>
                <Link
                  href="/cookies"
                  className="py-2.5 flex items-center justify-between text-sm font-medium text-slate-700 hover:text-[#003c95] transition-colors"
                >
                  <span>Cookie Policy</span>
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

          {/* Right Legal Body */}
          <div className="lg:col-span-9 space-y-8">
            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
              {TERMS_SECTIONS.map((section) => (
                <article
                  key={section.id}
                  id={section.id}
                  className="p-6 sm:p-8 scroll-mt-8"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="text-sm font-semibold text-[#003c95] tabular-nums">
                      {section.number}.
                    </span>
                    <h2 className="text-xl font-semibold text-slate-900 tracking-tight">
                      {section.title}
                    </h2>
                  </div>

                  <div className="mt-4 space-y-3.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {section.paragraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2.5 list-disc pl-5 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {section.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>

            {/* Registered Office & Support Details */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-slate-900">
                Room Papa Legal &amp; Customer Care Desk
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                For clarifications about these terms, booking disputes, or partner agreements, reach out directly:
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#003c95] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Headquarters
                    </p>
                    <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                      {COMPANY_INFO.address.full}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#003c95] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      24/7 Support Lines
                    </p>
                    <div className="mt-1 space-y-1">
                      {COMPANY_INFO.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/\s+/g, '')}`}
                          className="block text-sm font-medium text-slate-700 hover:text-[#003c95] tabular-nums"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#003c95] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Email Channels
                    </p>
                    <div className="mt-1 space-y-1">
                      <a
                        href={`mailto:${COMPANY_INFO.emails.support}`}
                        className="block text-sm font-medium text-[#003c95] hover:underline"
                      >
                        {COMPANY_INFO.emails.support}
                      </a>
                      <a
                        href={`mailto:${COMPANY_INFO.emails.partner}`}
                        className="block text-sm font-medium text-slate-700 hover:text-[#003c95]"
                      >
                        {COMPANY_INFO.emails.partner}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-slate-600">
                  Have a question about a specific reservation?
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#003c95] text-white text-sm font-medium hover:bg-[#002d73] transition-colors"
                >
                  Contact Support
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
