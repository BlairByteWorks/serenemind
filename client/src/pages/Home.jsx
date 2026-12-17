import HeroSection from '../components/home/HeroSection';
import ModalitiesSection from '../components/home/ModalitiesSection';
import CadenceSection from '../components/home/CadenceSection';
import SupportTrustSection from '../components/home/SupportTrustSection';
import QuietCtaSection from '../components/home/QuietCtaSection';

export default function Home() {
  return (
    <main className="flex flex-col">
      <HeroSection />
      <ModalitiesSection />
      <CadenceSection />
      <SupportTrustSection />
      <QuietCtaSection />
    </main>
  );
}
