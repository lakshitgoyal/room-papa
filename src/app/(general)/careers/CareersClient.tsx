'use client';

import React, { useState } from 'react';
import { MapPin, Clock, Briefcase, CheckCircle2, X, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/data/company';

interface JobOpening {
  id: string;
  title: string;
  department: 'Engineering' | 'Hospitality & Supply' | 'Guest Experience' | 'Growth & Marketing';
  location: string;
  type: string;
  experience: string;
  summary: string;
  responsibilities: string[];
}

const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'fullstack-nextjs',
    title: 'Full-Stack Engineer (Next.js & TypeScript)',
    department: 'Engineering',
    location: 'Remote (India) / Manali HQ',
    type: 'Full-time',
    experience: '2–5 years',
    summary:
      'Build and scale booking flows, search ranking, dynamic seasonal room pricing, and our Property Manager dashboard.',
    responsibilities: [
      'Architect responsive customer search, detail, and checkout experiences in Next.js App Router.',
      'Optimize multi-occupancy room pricing, seasonal hikes, and availability calendars.',
      'Maintain reliable payment, booking confirmation, and role-based partner workflows.',
    ],
  },
  {
    id: 'partner-onboarding-hp',
    title: 'Hospitality Partner Onboarding Specialist',
    department: 'Hospitality & Supply',
    location: 'Manali, Himachal Pradesh (On-site)',
    type: 'Full-time',
    experience: '1–3 years',
    summary:
      'Work directly with boutique resorts, cottages, and homestay owners across Manali, Jibhi, Kasol, Shimla, and Dharamshala.',
    responsibilities: [
      'Verify property quality, photography, room categories, and transparent house rules.',
      'Train hoteliers and hosts to manage inventory and bookings in the Room Papa Manager Portal.',
      'Negotiate exclusive guest perks and Best Price Guarantee parity.',
    ],
  },
  {
    id: 'regional-supply-west',
    title: 'Regional Supply Manager (Goa & Rajasthan)',
    department: 'Hospitality & Supply',
    location: 'Jaipur or Goa (Hybrid)',
    type: 'Full-time',
    experience: '3–6 years',
    summary:
      'Expand Room Papa’s verified portfolio of heritage havelis, beachfront villas, and business hotels in high-demand leisure corridors.',
    responsibilities: [
      'Build strategic partnerships with independent resorts and boutique chains.',
      'Drive seasonal getaway deals and weekend inventory availability.',
      'Track partner satisfaction, occupancy conversion, and review scores.',
    ],
  },
  {
    id: 'guest-care-associate',
    title: '24/7 Guest Experience Associate',
    department: 'Guest Experience',
    location: 'Manali HQ, Himachal Pradesh',
    type: 'Full-time',
    experience: '0–2 years',
    summary:
      'Be the calm, dependable voice for travellers needing booking assistance, date changes, check-in help, or GST invoice support.',
    responsibilities: [
      'Resolve guest phone and email inquiries rapidly with empathy and accuracy.',
      'Coordinate with property managers on special requests, early check-ins, and group stays.',
      'Document recurring guest feedback to improve our Help Center and product experience.',
    ],
  },
  {
    id: 'growth-content-lead',
    title: 'Destination Marketing & SEO Lead',
    department: 'Growth & Marketing',
    location: 'Remote (India)',
    type: 'Full-time',
    experience: '2–4 years',
    summary:
      'Shape destination storytelling and organic search growth for Indian weekend escapes, mountain stays, and seasonal campaigns.',
    responsibilities: [
      'Craft high-intent destination guides for Himachal, Kerala, Goa, and Rajasthan.',
      'Partner with regional travel creators and Instagram community campaigns.',
      'Measure organic booking conversion and repeat-traveller retention.',
    ],
  },
];

const DEPARTMENTS = [
  'All Teams',
  'Engineering',
  'Hospitality & Supply',
  'Guest Experience',
  'Growth & Marketing',
] as const;

export default function CareersClient() {
  const [selectedDept, setSelectedDept] = useState<(typeof DEPARTMENTS)[number]>('All Teams');
  const [applyingRole, setApplyingRole] = useState<JobOpening | null>(null);
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    phone: '',
    portfolio: '',
    note: '',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedRoles, setSubmittedRoles] = useState<Record<string, boolean>>({});

  const filteredJobs =
    selectedDept === 'All Teams'
      ? JOB_OPENINGS
      : JOB_OPENINGS.filter((job) => job.department === selectedDept);

  const handleOpenApply = (job: JobOpening) => {
    setApplyingRole(job);
    setFormError(null);
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.fullName.trim() || !formState.email.trim() || !formState.phone.trim()) {
      setFormError('Please fill in your full name, email address, and phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }

    if (applyingRole) {
      setSubmittedRoles((prev) => ({ ...prev, [applyingRole.id]: true }));
    }
    setFormError(null);
    setFormState({ fullName: '', email: '', phone: '', portfolio: '', note: '' });
    setApplyingRole(null);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Hero */}
      <section className="bg-[#003c95] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <p className="text-sm text-blue-200 mb-3">Careers at Room Papa · Manali HQ & Remote India</p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-3xl text-balance">
            Help travellers across India book stays they genuinely love.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-blue-100 max-w-2xl leading-relaxed">
            We are a focused hospitality and technology team headquartered in Manali, building transparent hotel and homestay booking tools for guests and independent hosts nationwide.
          </p>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <p className="text-xs font-semibold text-[#003c95]">01.</p>
              <h2 className="mt-1.5 text-lg font-bold text-slate-900">Work from the mountains or home</h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Flexible hybrid work for engineering and growth roles, alongside our collaborative hub on Circuit House Road in Manali.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#003c95]">02.</p>
              <h2 className="mt-1.5 text-lg font-bold text-slate-900">Annual stay credits</h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Every team member receives yearly Room Papa booking credits to experience our partner properties firsthand across India.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#003c95]">03.</p>
              <h2 className="mt-1.5 text-lg font-bold text-slate-900">High ownership, clear impact</h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Small teams ship directly to thousands of travellers and local hospitality entrepreneurs without layers of bureaucracy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Open positions
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Showing {filteredJobs.length} open {filteredJobs.length === 1 ? 'role' : 'roles'} across Room Papa
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 rounded-lg self-start">
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept}
                type="button"
                onClick={() => setSelectedDept(dept)}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  selectedDept === dept
                    ? 'bg-white text-[#003c95] shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg bg-white">
          {filteredJobs.map((job) => {
            const isApplied = !!submittedRoles[job.id];
            return (
              <div key={job.id} className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                <div className="flex-1">
                  <p className="text-xs font-medium text-slate-500">
                    {job.department} · {job.type} · {job.experience}
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold text-slate-900">{job.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#003c95] shrink-0" />
                    <span>{job.location}</span>
                  </p>
                  <p className="mt-3 text-sm text-slate-700 leading-relaxed max-w-3xl">
                    {job.summary}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm text-slate-600 list-disc list-inside">
                    {job.responsibilities.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="shrink-0 flex flex-col items-start lg:items-end gap-2">
                  {isApplied ? (
                    <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-4 py-2.5 rounded-md">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Application Received</span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleOpenApply(job)}
                      className="inline-flex items-center gap-2 bg-[#003c95] text-white font-semibold px-5 py-2.5 rounded-md hover:bg-[#002d73] transition-colors text-sm whitespace-nowrap"
                    >
                      <span>Apply Now</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* General Application Notice */}
        <div className="mt-10 p-6 sm:p-8 rounded-lg bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Don&apos;t see a role that fits?</h3>
            <p className="text-sm text-slate-600 mt-1">
              Write to us at{' '}
              <a href={`mailto:${COMPANY_INFO.emails.partner}`} className="text-[#003c95] font-semibold hover:underline">
                {COMPANY_INFO.emails.partner}
              </a>{' '}
              with your resume and how you&apos;d like to contribute to Room Papa.
            </p>
          </div>
          <a
            href={`mailto:${COMPANY_INFO.emails.partner}?subject=General%20Application%20-%20Room%20Papa`}
            className="inline-flex items-center justify-center gap-2 border border-[#003c95] text-[#003c95] font-semibold px-5 py-2.5 rounded-md hover:bg-[#003c95] hover:text-white transition-colors text-sm whitespace-nowrap shrink-0"
          >
            <span>Send General Inquiry</span>
          </a>
        </div>
      </section>

      {/* Application Modal */}
      {applyingRole && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setApplyingRole(null)}
        >
          <div
            className="bg-white rounded-lg shadow-xl w-full max-w-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#003c95] text-white px-6 py-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-blue-200">{applyingRole.department} · {applyingRole.location}</p>
                <h3 className="text-lg font-bold mt-0.5">Apply for {applyingRole.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setApplyingRole(null)}
                className="p-1 rounded-md hover:bg-white/10"
                aria-label="Close application form"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleApplySubmit} className="p-6 space-y-4">
              <div className="flex items-center gap-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1"><Briefcase className="w-3.5 h-3.5" /> {applyingRole.type}</span>
                <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {applyingRole.experience}</span>
              </div>

              {formError && (
                <div className="p-3 rounded-md bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                  {formError}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={formState.fullName}
                  onChange={(e) => setFormState((prev) => ({ ...prev, fullName: e.target.value }))}
                  placeholder="Your full name"
                  className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#003c95]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#003c95]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={formState.phone}
                    onChange={(e) => setFormState((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="+91 98765 43210"
                    className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#003c95]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Resume / LinkedIn / Portfolio URL</label>
                <input
                  type="url"
                  value={formState.portfolio}
                  onChange={(e) => setFormState((prev) => ({ ...prev, portfolio: e.target.value }))}
                  placeholder="https://linkedin.com/in/..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#003c95]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Brief Note</label>
                <textarea
                  rows={3}
                  value={formState.note}
                  onChange={(e) => setFormState((prev) => ({ ...prev, note: e.target.value }))}
                  placeholder="Tell us about your relevant experience..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#003c95]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setApplyingRole(null)}
                  className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 rounded-md hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold text-white bg-[#003c95] rounded-md hover:bg-[#002d73]"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
