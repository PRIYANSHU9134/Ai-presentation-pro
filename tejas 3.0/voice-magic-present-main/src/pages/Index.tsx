import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Stats from '@/components/Stats';
import About from '@/components/About';
import Pricing from '@/components/Pricing';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { FloatingBlur } from '@/components/FloatingBlur';

const Index = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background floating elements */}
      <FloatingBlur color="purple" size="lg" className="top-1/4 right-0" />
      <FloatingBlur color="pink" size="md" className="bottom-1/4 left-0" />
      <FloatingBlur color="purple" size="sm" className="top-3/4 right-1/3" />
      
      <Navigation />
      
      <main>
        <Hero />
        <Stats />
        <section id="features">
          <Features />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="pricing">
          <Pricing />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
