import GlobalCanvas from './components/GlobalCanvas';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesOverview from './components/ServicesOverview';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <GlobalCanvas />
      <Navbar />
      <main>
        <HeroSection />
        <ServicesOverview />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
