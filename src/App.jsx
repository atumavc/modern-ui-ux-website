import { useEffect, useState } from 'react';
import Navbar from './Components/Navbar';
import Hero from './Components/Hero';
import Features from './Components/Features';
import Pricing from './Components/Pricing';
import Testimonials from './Components/Testimonials';
import Footer from './Components/Footer';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 50);
    }

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
    }, []);
  return (
  <div className='min-h-screen bg-slate-950 text-white overflow-hidden'> 
  <Navbar scrolled={scrolled} />
  <Hero />
  <Features />
  <Pricing />
  <Testimonials />
  <Footer />
  </div>
  );
}

export default App
