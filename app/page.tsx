import { Hero } from './components/Hero';
import { FeatureGrid } from './components/FeatureGrid';
import { HeliosLogIDT } from './components/HeliosLogIDT';
import { Footer } from './components/Footer';

export default function Home() {
  return (
    <>
      <Hero />
      <div className="relative z-10 bg-[#050505]">
        <FeatureGrid />
        <HeliosLogIDT />
        <Footer />
      </div>
    </>
  );
}
