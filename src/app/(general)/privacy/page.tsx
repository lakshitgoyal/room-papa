import type { Metadata } from 'next';
import Link from 'next/link';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/data/company';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Learn how Room Papa collects, uses, protects, and shares personal, booking, GST, and payment information, along with your privacy rights and grievance contact.',
};

interface PrivacySection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    id: 'information-collected',
    number: '01',
    title: 'Information We Collect',
    paragraphs: [
      `At ${COMPANY_INFO.name}, we collect only the information needed to help you search, reserve, manage, or list stays smoothly and securely across India.`,
    ],
    bullets: [
      'Account & Profile Details: Name, email address, phone number, role (guest or property manager), and authentication credentials.',
      'Booking & Guest Information: Check-in and check-out dates, destination, room categories, guest counts, meal plans, special arrival requests, and optional corporate GST details (GSTIN and company name) submitted during checkout.',
      'Payment Metadata: Transaction reference IDs, payment status, and payment method type provided via Razorpay. Room Papa never collects or stores your full debit/credit card number, CVV, or UPI PIN.',
      'Partner Onboarding Details: Property address, photos, contact numbers, room tariffs, and bank payout details provided by verified Property Managers.',
      'Usage & Preferences: Selected display currency, recent destination searches, and basic browser/device technical data needed to keep the platform reliable.',
    ],
  },
  {
    id: 'how-we-use',
    number: '02',
    title: 'How We Use Your Information',
    paragraphs: [
      'We use your information strictly for legitimate hospitality, operational, and customer-care purposes:',
    ],
    bullets: [
      'Confirming and fulfilling reservations, transmitting stay details to the booked property, and delivering booking confirmations or GST invoices.',
      'Providing 24/7 customer support for modifications, cancellations, refund tracking, and Best Price Guarantee claims.',
      'Personalizing search convenience such as remembering your preferred currency, recent searches, and saved property preferences.',
      'Preventing fraudulent transactions, verifying property managers, and maintaining platform security.',
      'Complying with applicable Indian taxation, hospitality, and statutory record-keeping obligations.',
    ],
  },
  {
    id: 'how-we-share',
    number: '03',
    title: 'How We Share Information',
    paragraphs: [
      'Room Papa does not sell your personal information to third-party data brokers. We share relevant details only with trusted parties required to deliver your stay:',
    ],
    bullets: [
      'Booked Properties & Hosts: Guest name, phone number, check-in/out dates, occupancy, meal plan, and arrival notes are shared with the property you reserve so they can prepare your stay.',
      'Payment Gateways: Online payments are routed directly through Razorpay under encrypted, PCI-DSS compliant protocols.',
      'Infrastructure & Communication Providers: Cloud hosting, transactional email notifications, and image storage providers bound by confidentiality commitments.',
      'Legal & Regulatory Authorities: When strictly required by applicable Indian law, lawful government order, or to protect guests and property partners against fraud.',
    ],
  },
  {
    id: 'retention-security',
    number: '04',
    title: 'Data Retention & Security',
    paragraphs: [
      'We retain account and booking records for as long as your account remains active or as required to fulfil statutory accounting, GST, and dispute-resolution obligations under Indian law.',
      'We protect personal information using encrypted HTTPS transport, role-based access controls across guest, manager, and administrator portals, and strict payment tokenization via Razorpay. While no online system can guarantee absolute immunity, we continually audit our safeguards.',
    ],
  },
  {
    id: 'your-rights',
    number: '05',
    title: 'Your Privacy Rights & Choices',
    paragraphs: [
      'You remain in control of your personal data on Room Papa. Subject to applicable law, you may:',
    ],
    bullets: [
      'Access and review your profile details and reservation history directly from your account.',
      'Request correction of inaccurate guest, contact, or GST details.',
      'Request deletion of your account and non-statutory personal data by emailing help@roompapa.com from your registered email address.',
      'Opt out of promotional travel offers or manage optional browser cookies at any time without affecting essential booking functionality.',
    ],
  },
  {
    id: 'cookies-storage',
    number: '06',
    title: 'Cookies & Local Browser Storage',
    paragraphs: [
      'Room Papa uses essential session cookies and browser local storage to maintain sign-in sessions, preserve your reservation draft during checkout, remember your chosen display currency, and recall recent searches.',
      'You can review every storage category and customize your consent choices at any time on our Cookie Policy page.',
    ],
  },
  {
    id: 'childrens-privacy',
    number: '07',
    title: "Children's Privacy",
    paragraphs: [
      'Room Papa services and bookings are intended for individuals aged 18 years and older. While parents or legal guardians may include children in a family booking guest count, we do not knowingly create accounts for or collect personal data directly from minors under 18.',
    ],
  },
  {
    id: 'grievance-contact',
    number: '08',
    title: 'Grievance Officer & Privacy Contact',
    paragraphs: [
      `In accordance with the Information Technology Act, 2000 and applicable Indian data protection rules, if you have privacy questions, data access requests, or grievances regarding the processing of your personal information, please contact our Privacy & Grievance Desk at ${COMPANY_INFO.emails.support} or reach our Manali headquarters below. We acknowledge privacy inquiries promptly and aim to resolve them within 15 business days.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header Banner */}
      <section className="bg-[#003c95] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-200">
            Legal · {COMPANY_INFO.name}
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            Privacy Policy
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-blue-100 leading-relaxed">
            How Room Papa collects, uses, safeguards, and respects your personal and booking data every time you plan a trip with us.
          </p>
          <p className="mt-5 text-sm text-blue-200 tabular-nums">
            Last updated: {COMPANY_INFO.legalLastUpdated} · Effective across India
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Left Sidebar */}
          <aside className="lg:col-span-3 lg:sticky lg:top-8 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                On This Page
              </h2>
              <nav aria-label="Privacy policy table of contents" className="mt-4 space-y-2">
                {PRIVACY_SECTIONS.map((section) => (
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
                  href="/terms"
                  className="py-2.5 flex items-center justify-between text-sm font-medium text-slate-700 hover:text-[#003c95] transition-colors"
                >
                  <span>Terms &amp; Conditions</span>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </Link>
                <Link
                  href="/cookies"
                  className="py-2.5 flex items-center justify-between text-sm font-medium text-slate-700 hover:text-[#003c95] transition-colors"
                >
                  <span>Cookie Policy &amp; Preferences</span>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </Link>
                <Link
                  href="/contact"
                  className="pt-2.5 flex items-center justify-between text-sm font-medium text-slate-700 hover:text-[#003c95] transition-colors"
                >
                  <span>Contact Privacy Desk</span>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Privacy Body */}
          <div className="lg:col-span-9 space-y-8">
            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
              {PRIVACY_SECTIONS.map((section) => (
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

                  {section.id === 'cookies-storage' && (
                    <div className="mt-5">
                      <Link
                        href="/cookies"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#003c95] hover:underline"
                      >
                        Manage your cookie preferences
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  )}
                </article>
              ))}
            </div>

            {/* Grievance & Contact Block */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-slate-900">
                Privacy &amp; Grievance Office
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Submit data access, correction, or account deletion requests directly to our team:
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#003c95] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Registered Office
                    </p>
                    <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                      {COMPANY_INFO.address.full}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#003c95] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Privacy Email
                    </p>
                    <a
                      href={`mailto:${COMPANY_INFO.emails.support}`}
                      className="mt-1 block text-sm font-medium text-[#003c95] hover:underline"
                    >
                      {COMPANY_INFO.emails.support}
                    </a>
                    <p className="mt-1 text-xs text-slate-500">
                      Subject: Privacy / Data Request
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#003c95] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Support Desk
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
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
