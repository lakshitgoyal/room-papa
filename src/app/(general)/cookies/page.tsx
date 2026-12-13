import type { Metadata } from 'next';
import CookiesClient from './CookiesClient';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description:
    'Review the cookies and browser storage used by Room Papa for sign-in sessions, currency preferences, and reservation drafts, and manage your cookie settings.',
};

export default function CookiesPage() {
  return <CookiesClient />;
}
