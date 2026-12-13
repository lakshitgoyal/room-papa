import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin, Phone, Mail } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/data/company';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Room Papa — born in Manali, Himachal Pradesh, connecting travellers with curated hotels, cottages, homestays, resorts, and villas across India.',
};

const pillars = [
  {
    index: '01',
    title: 'Best Price Guarantee',
    description:
      'Transparent INR and multi-currency rates sourced directly from verified hosts and hotel partners, with price matching and zero surprise checkout markups.',
  },
  {
    index: '02',
    title: 'Flexible Booking & Free Cancellation',
    description:
      'Travel plans change. Clear cancellation windows, pay-at-property options on eligible stays, and instant booking confirmations keep every itinerary stress-free.',
  },
  {
    index: '03',
    title: 'Verified Stays Across Every Travel Style',
    description:
      'From Jibhi cedar treehouses and Old Manali cottages to Jaipur heritage havelis, Goa beachfront villas, and business hotels in Mumbai and Delhi.',
  },
  {
    index: '04',
    title: '24/7 Local & Dedicated Traveller Care',
    description:
      'Real human support from our headquarters in Manali via phone and email—ready to assist with check-ins, date changes, group stays, and GST invoices.',
  },
];

const stayCategories = [
  { name: 'Mountain Resorts & Cottages', image: '/images/unique1.avif', query: 'Resort', region: 'Manali · Jibhi · Shimla' },
  { name: 'Beachfront Villas', image: '/images/unique2.avif', query: 'Villa', region: 'Goa · Coastal Escapes' },
  { name: 'Heritage & City Hotels', image: '/images/unique3.avif', query: 'Hotel', region: 'Jaipur · Delhi · Mumbai' },
  { name: 'Homestays & Treehouses', image: '/images/unique4.avif', query: 'Homestay', region: 'Kerala · Himachal Valleys' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Hero Section */}
      <section className="bg-[#003c95] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-sm text-blue-200 mb-3">
                Manali, Himachal Pradesh · Pan-India Hospitality
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-balance">
                Trusted stays across India, rooted in mountain hospitality.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-blue-100 leading-relaxed max-w-2xl">
                Room Papa helps leisure travellers, families, remote workers, and corporate guests discover and book verified hotels, apartments, villas, resorts, and homestays with instant confirmation and transparent pricing.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/search"
                  className="inline-flex items-center gap-2 bg-white text-[#003c95] font-semibold px-6 py-3 rounded-md hover:bg-blue-50 transition-colors text-sm whitespace-nowrap shrink-0"
                >
                  <span>Explore Verified Stays</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-white/60 text-white font-semibold px-6 py-3 rounded-md hover:bg-white/10 transition-colors text-sm whitespace-nowrap shrink-0"
                >
                  <span>Partner With Room Papa</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-72 sm:h-80 lg:h-full min-h-[280px] w-full rounded-lg overflow-hidden border border-white/15">
                <Image
                  src="/images/background-hero.jpg"
                  alt="Himalayan valley landscape near Room Papa headquarters in Manali"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-xs text-blue-100">Headquartered in Kullu Valley</p>
                  <p className="text-sm font-semibold mt-0.5">
                    Circuit House Road, Manali · Serving guests nationwide
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proof Strip */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-[#003c95] tabular-nums">7</p>
              <p className="text-sm text-slate-600 mt-1">Accommodation types from homestays to 5-star resorts</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-[#003c95] tabular-nums">16+</p>
              <p className="text-sm text-slate-600 mt-1">Signature Indian destinations including Himachal, Goa & Rajasthan</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-[#003c95] tabular-nums">24/7</p>
              <p className="text-sm text-slate-600 mt-1">Direct phone and email assistance for every booking</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-[#003c95] tabular-nums">100%</p>
              <p className="text-sm text-slate-600 mt-1">Verified host onboarding with GST invoice support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
              Built on the road from Manali to every corner of India
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Room Papa began in Manali—right off Circuit House Road—with a straightforward observation: travellers looking for authentic mountain cottages, reliable city hotels, or family-ready homestays were forced to navigate opaque pricing, unpredictable cancellation terms, and impersonal call centres.
            </p>
            <p className="mt-4 text-slate-600 leading-relaxed">
              We built a platform that serves both sides of hospitality equally well. Guests compare honest prices with clear meal-plan choices (Room Only, Breakfast, or All Meals) and instant booking confirmations, while independent hoteliers and homestay managers get a dedicated Manager Portal to manage room inventory, seasonal pricing, and guest bookings directly.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {pillars.map((pillar) => (
              <div
                key={pillar.index}
                className="p-6 rounded-lg border border-slate-200 bg-white"
              >
                <p className="text-xs font-semibold text-[#003c95] tabular-nums">{pillar.index}.</p>
                <h3 className="mt-2 text-lg font-bold text-slate-900">{pillar.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curated Stays Showcase */}
      <section className="bg-slate-50 border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Stays curated for how India travels
              </h2>
              <p className="mt-2 text-slate-600">
                Browse our core accommodation categories across mountains, beaches, heritage cities, and business hubs.
              </p>
            </div>
            <Link
              href="/search"
              className="text-sm font-semibold text-[#003c95] hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <span>View all properties</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stayCategories.map((cat) => (
              <Link
                key={cat.name}
                href={`/search?propertyType=${encodeURIComponent(cat.query)}`}
                className="group block bg-white rounded-lg border border-slate-200 overflow-hidden hover:border-[#003c95] transition-colors"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-slate-900 group-hover:text-[#003c95] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">{cat.region}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HQ & Direct Contact Footer Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="rounded-lg border border-slate-200 bg-white p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold text-slate-900">Visit or reach our Manali headquarters</h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base leading-relaxed">
              Whether you are planning a family holiday, booking corporate travel with GST invoicing, or listing your property on Room Papa, our team is ready to help.
            </p>
            <div className="mt-6 space-y-3 text-sm text-slate-700">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#003c95] mt-0.5 shrink-0" />
                <span>{COMPANY_INFO.address.full}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#003c95] shrink-0" />
                <span>{COMPANY_INFO.phones.join(' · ')}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#003c95] shrink-0" />
                <span>
                  {COMPANY_INFO.emails.support} (Guest Support) · {COMPANY_INFO.emails.partner} (Partners)
                </span>
              </p>
            </div>
          </div>
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-[#003c95] text-white font-semibold px-6 py-3 rounded-md hover:bg-[#002d73] transition-colors text-sm w-full sm:w-auto lg:w-64 whitespace-nowrap"
            >
              <span>Contact Our Team</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/careers"
              className="inline-flex items-center justify-center gap-2 border border-slate-300 text-slate-800 font-semibold px-6 py-3 rounded-md hover:bg-slate-50 transition-colors text-sm w-full sm:w-auto lg:w-64 whitespace-nowrap"
            >
              <span>Explore Open Roles</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
