import React from 'react';

interface PropertyInfoProps {
  onContactClick: () => void;
}

const PropertyInfo: React.FC<PropertyInfoProps> = ({ onContactClick }) => {
  return (
    <section className="py-20 bg-gradient-to-r from-purple-900 via-blue-900 to-teal-800 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-yellow-400 to-purple-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-blue-400 to-teal-600 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-10 md:p-16 border border-white/20 shadow-2xl">
          <div className="text-yellow-300 text-lg font-medium mb-4 tracking-widest">LUXURY AWAITS</div>
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-8 leading-tight">
            Premium Living Experience<br />in the Heart of Mysore
          </h3>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed max-w-3xl mx-auto">
            This magnificently maintained residence features 3 spacious bedrooms, 2 elegant bathrooms, and premium modern amenities. 
            Nestled in the prestigious Ramakrishna Nagar area, professionally managed by Mr. Balaji Srinivasan.
          </p>
          <button
            onClick={onContactClick}
            className="bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 px-10 py-5 rounded-full font-bold text-lg hover:from-yellow-300 hover:to-orange-400 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-yellow-500/25"
          >
            🏡 Begin Your Journey Here 🏡
          </button>
        </div>
      </div>
    </section>
  );
};

export default PropertyInfo;