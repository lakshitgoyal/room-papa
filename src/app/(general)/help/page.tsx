import type { Metadata } from 'next';
import HelpClient from './HelpClient';

export const metadata: Metadata = {
  title: 'Help Center',
  description:
    'Browse Room Papa Help Center guides for booking confirmations, free cancellations, GST invoices, check-in rules, and property partner onboarding.',
};

export default function HelpPage() {
  return <HelpClient />;
}
