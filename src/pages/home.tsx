import { Navbar } from '@/components/navbar';
import { HeroSection } from '@/components/hero-section';
import { CollectionsSection } from '@/components/collections-section';
import { ExhibitionSection } from '@/components/exhibition-section';
import { AboutSection } from '@/components/about-section';
import { WhyUsSection } from '@/components/why-us-section';
import { ContactSection } from '@/components/contact-section';
import { Footer } from '@/components/footer';
import { FloatingWhatsApp } from '@/components/floating-whatsapp';

export default function Home() {
  return (
    <div className="min-h-[100dvh] grain-texture">
      <Navbar />
      <HeroSection />
      <CollectionsSection />
      <ExhibitionSection />
      <AboutSection />
      <WhyUsSection />
      <ContactSection />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
