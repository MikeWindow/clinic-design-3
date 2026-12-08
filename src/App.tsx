import Header from '@/components/Header';
import Hero from '@/components/Hero';
import TrustBar from '@/components/TrustBar';
import AboutDoctor from '@/components/AboutDoctor';
import Treatments from '@/components/Treatments';
import WhyChooseUs from '@/components/WhyChooseUs';
import Timings from '@/components/Timings';
import Location from '@/components/Location';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import MobileCTABar from '@/components/MobileCTABar';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <AboutDoctor />
        <Treatments />
        <WhyChooseUs />
        <Timings />
        <Location />
        <Contact />
      </main>
      <Footer />
      <MobileCTABar />
      <div aria-hidden="true" className="h-[4.5rem] lg:hidden" />
    </div>
  );
}
