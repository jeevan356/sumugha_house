import React, { useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import PropertyInfo from './components/PropertyInfo';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

function App() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const scrollToGallery = () => {
    galleryRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F6F2E9]">
      <Header onContactClick={scrollToContact} />
      <Hero onExploreClick={scrollToGallery} />
      
      <div ref={galleryRef}>
        <Gallery />
      </div>
      
      <PropertyInfo onContactClick={scrollToContact} />
      
      <div ref={contactRef}>
        <Contact />
      </div>
      
      <Footer />
      <Chatbot />
    </div>
  );
}

export default App;