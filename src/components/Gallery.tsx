import React, { useState, useMemo } from 'react';
import { categories, galleryImages } from '../data/gallery';
import { Image } from '../types';
import Lightbox from './Lightbox';

const Gallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImages, setLightboxImages] = useState<Image[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const filteredImages = useMemo(() => {
    if (activeFilter === 'all') {
      return galleryImages;
    }
    return galleryImages.filter(image => image.category === activeFilter);
  }, [activeFilter]);

  const handleFilterChange = (filterId: string) => {
    setActiveFilter(filterId);
  };

  const openLightbox = (image: Image, images: Image[]) => {
    const categoryImages = images.filter(img => img.category === image.category);
    const imageIndex = categoryImages.findIndex(img => img.id === image.id);
    
    setLightboxImages(categoryImages);
    setCurrentImageIndex(imageIndex);
    setLightboxOpen(true);
  };

  const navigateLightbox = (index: number) => {
    setCurrentImageIndex(index);
  };

  return (
    <section id="gallery" className="py-20 bg-gradient-to-br from-purple-50 via-blue-50 to-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-12">
          <div className="text-lg text-purple-600 font-medium mb-4 tracking-widest">EXPLORE</div>
          <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-800 via-blue-700 to-teal-600 bg-clip-text text-transparent mb-6">
            Every Magnificent Space
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Journey through the exquisitely designed rooms and spaces that make Srinivasa Nilaya an extraordinary home
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleFilterChange(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl ${
                activeFilter === category.id
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-purple-300'
                  : 'bg-white text-gray-700 hover:bg-gradient-to-r hover:from-purple-100 hover:to-blue-100 hover:text-purple-700 shadow-gray-200'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              className="break-inside-avoid cursor-pointer group"
              onClick={() => openLightbox(image, filteredImages)}
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:rotate-1 border border-purple-100">
                <div className="relative overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-auto object-cover group-hover:scale-125 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/0 to-transparent group-hover:from-purple-900/60 group-hover:via-blue-900/40 group-hover:to-transparent transition-all duration-500 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-full font-medium shadow-2xl backdrop-blur-sm">
                        ✨ View Gallery ✨
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-gradient-to-r from-purple-50 to-blue-50">
                  <h3 className="text-xl font-bold bg-gradient-to-r from-purple-700 to-blue-600 bg-clip-text text-transparent group-hover:from-purple-800 group-hover:to-blue-700 transition-all duration-300">
                    {image.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredImages.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-[#1D1D1B]/60">
              No images found for the selected category.
            </p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={lightboxImages}
        currentIndex={currentImageIndex}
        onNavigate={navigateLightbox}
      />
    </section>
  );
};

export default Gallery;