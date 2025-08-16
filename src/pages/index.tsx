import Header from '../components/custom/Header';
import HeroSection from '../components/custom/HeroSection';
import StatsSection from '../components/custom/StatsSection';
import ToolsSection from '@/components/custom/ToolsSection';
import GallerySection from '../components/custom/GallerySection';
import ChecklistSection from '../components/custom/ChecklistSection';
import TestimonialsSection from '../components/custom/TestimonialsSection';
import ContactSection from '../components/custom/ContactSection';
import Footer from '../components/custom/Footer';

const Home = () => {
  return (
    <>
      <Header />
      <main className="font-sans text-gray-800">
        <HeroSection />
        <StatsSection />
        <ToolsSection />
        <GallerySection />
        <ChecklistSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
};

export default Home;
