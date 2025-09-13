import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-purple-900 to-blue-900 text-white py-12 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-purple-400 to-blue-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-tl from-teal-400 to-purple-600 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center relative z-10">
          <div className="text-3xl font-bold mb-4 bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
           SUMUGHA HOUSE
          </div>
          <p className="text-lg mb-2">
            © 2025 SUMUGHA HOUSE, Mysore. All rights reserved.
          </p>
          <p className="text-purple-200 opacity-80">
            ✨ Where Luxury Meets Tradition in the Heart of Ramakrishna Nagar ✨
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;