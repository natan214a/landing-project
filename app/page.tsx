import Hero from '../components/Hero';
import Benefits from '../components/Benefits';
import HowItWorks from '../components/HowItWorks';
import Testimonials from '../components/Testimonials';
import Guarantee from '../components/Guarantee';
import CTA from '../components/CTA';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';

export default function Page() {
  return (
    <main>
      <Hero />
      <Benefits />
      <HowItWorks />
      <Testimonials />
      <Guarantee />
      <CTA />
      <FAQ />
      <Footer />
    </main>
  );
}