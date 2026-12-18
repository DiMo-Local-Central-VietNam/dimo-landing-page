import type { Metadata } from 'next';
import { TermsOfServiceView } from '@/views/legal';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Terms of Service for DiMo – Huế, Đà Nẵng, Hội An, covering Free tools, 14-Day Trip Pass, Slow Traveler Annual, Agoda disclosure, and Wikimedia Commons credits.',
};

export default function TermsPage() {
  return <TermsOfServiceView />;
}
