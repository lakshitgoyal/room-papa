import type { Metadata } from 'next';
import FaqClient from './FaqClient';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description:
    'Find answers to common questions about Room Papa bookings, free cancellations, Razorpay/UPI payments, GST invoices, check-in ID rules, and property hosting.',
};

export default function FaqPage() {
  return <FaqClient />;
}
