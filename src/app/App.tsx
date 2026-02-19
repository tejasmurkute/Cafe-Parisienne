import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { MenuHighlights } from './components/MenuHighlights';
import { Services } from './components/Services';
import { Reviews } from './components/Reviews';
import { Hours } from './components/Hours';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { useEffect } from 'react';

export default function App() {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <About />
        <MenuHighlights />
        <Services />
        <Reviews />
        <Hours />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
