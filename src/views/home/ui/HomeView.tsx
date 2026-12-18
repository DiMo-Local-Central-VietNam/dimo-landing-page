import { EarlyAccessModal } from '@/features/early-access-modal';
import { CitiesEditorialStrip } from '@/widgets/cities-editorial-strip';
import { GlassNavbar } from '@/widgets/glass-navbar';
import { HeroShowcase } from '@/widgets/hero-showcase';
import { InteractiveToolsSection } from '@/widgets/interactive-tools-section';
import { NightBannerAndFooter } from '@/widgets/night-cta-and-footer';
import { PricingSection } from '@/widgets/pricing-section';

export function HomeView() {
  return (
    <div className="min-h-screen paper-grain">
      <GlassNavbar />
      <main>
        <HeroShowcase />
        <InteractiveToolsSection />
        <CitiesEditorialStrip />
        <PricingSection />
      </main>
      <NightBannerAndFooter />
      <EarlyAccessModal />
    </div>
  );
}
