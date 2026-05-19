import HeroSection from '../components/home/HeroSection.jsx';
import ImageMarquee from '../components/home/ImageMarquee.jsx';
import ModuleCards from '../components/home/ModuleCards.jsx';
import BenefitsSection from '../components/home/BenefitsSection.jsx';
import WaveDivider from '../components/common/WaveDivider.jsx';

export default function Home() {
  return (
    <>
      <HeroSection />
      <WaveDivider from="#F0EBC5" color="#FFFDF1" />
      <ImageMarquee />
      <ModuleCards />
      <BenefitsSection />
    </>
  );
}
