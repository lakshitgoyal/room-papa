import type { Metadata } from 'next';
import PressClient from './PressClient';

export const metadata: Metadata = {
  title: 'Press & Media',
  description:
    'Official Room Papa press releases, company milestones, media contacts, and brand guidelines.',
};

export default function PressPage() {
  return <PressClient />;
}
