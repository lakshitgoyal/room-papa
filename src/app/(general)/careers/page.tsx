import type { Metadata } from 'next';
import CareersClient from './CareersClient';

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Join Room Papa in Manali or remotely across India. Explore open roles in engineering, hospitality partnerships, guest care, and marketing.',
};

export default function CareersPage() {
  return <CareersClient />;
}
