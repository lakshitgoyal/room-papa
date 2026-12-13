import type { Metadata } from 'next';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact Room Papa customer care or partner team by phone, email, or message. Headquartered on Circuit House Road, Manali, Himachal Pradesh.',
};

export default function ContactPage() {
  return <ContactClient />;
}
