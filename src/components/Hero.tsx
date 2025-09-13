import React from 'react';

interface HeroProps {
  onExploreClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onExploreClick }) => {
  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background Video/Image */}
      <div className="absolute inset-0">
        <img
          src="/extra/a1 (2).jpg"
          alt="Srinivasa Nilaya Exterior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/60 via-blue-900/50 to-teal-800/60"></div>
      </div>
      
      {/* Content Overlay */}
      <div className="relative z-10 h-full flex items-center justify-center text-center">
        <div className="max-w-4xl mx-auto px-4">
          <div className="mb-8">
            <div className="text-2xl md:text-3xl text-yellow-300 font-light mb-4 tracking-widest">
              WELCOME TO
            </div>
            
          </div>
          <p className="text-xl md:text-2xl text-blue-100 mb-4 font-light">
            A Majestic Residence in the Heart of Mysore
          </p> {/* Changed from </h1> to </p> */}
          <p className="text-lg md:text-xl text-purple-200 mb-8 font-light">
            House No. 1619, Ramakrishna Nagar
          </p>
          <button
            onClick={onExploreClick}
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-10 py-5 text-lg font-medium rounded-full hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-purple-500/25"
          >
            ✨ Discover the Magic ✨
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
        <div className="w-6 h-10 border-2 border-yellow-300 rounded-full flex justify-center bg-white/10 backdrop-blur-sm">
          <div className="w-1 h-3 bg-gradient-to-b from-yellow-300 to-purple-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;