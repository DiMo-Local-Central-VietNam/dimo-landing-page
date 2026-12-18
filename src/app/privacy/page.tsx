import type { Metadata } from 'next';
import { PrivacyPolicyView } from '@/views/legal';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy Policy for DiMo – Huế, Đà Nẵng, Hội An, including Google Gemini AI 5.1.2(i) privacy boundaries and 2-step in-app Account Deletion.',
};

export default function PrivacyPage() {
  return <PrivacyPolicyView />;
}
