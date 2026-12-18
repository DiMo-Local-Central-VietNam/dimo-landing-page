import type { Metadata } from 'next';
import { SupportHubView } from '@/views/support';

export const metadata: Metadata = {
  title: 'Support & Help Center',
  description:
    'Official Traveler Support for DiMo – Huế, Đà Nẵng, Hội An (@dimo.vivu): Restore Purchases, Delete Account, and report outdated place info.',
};

export default function SupportPage() {
  return <SupportHubView />;
}
