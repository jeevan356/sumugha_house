import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Image } from '../types';

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  images: Image[];
  currentIndex: number;
  onNavigate: (index: number) => void;
}

const Lightbox: React.FC<LightboxProps> = ({
  isOpen,
  onClose,
  images,
  currentIndex,
  onNavigate
}) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!isOpen) return;
      
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        onNavigate(currentIndex - 1);
      } else if (e.key === 'ArrowRight' && currentIndex < images.length - 1) {
        onNavigate(currentIndex + 1);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isOpen, currentIndex, images.length, onClose, onNavigate]);

  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex];

  return (
    <div className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-10 text-white hover:text-purple-400 transition-colors duration-200 bg-black/30 rounded-full p-2 backdrop-blur-sm"
      >
        <X size={32} />
      </button>

      {/* Navigation Arrows */}
      {currentIndex > 0 && (
        <button
          onClick={() => onNavigate(currentIndex - 1)}
          className="absolute left-6 top-1/2 transform -translate-y-1/2 z-10 text-white hover:text-purple-400 transition-colors duration-200 bg-black/30 rounded-full p-3 backdrop-blur-sm"
        >
          <ChevronLeft size={48} />
        </button>
      )}

      {currentIndex < images.length - 1 && (
        <button
          onClick={() => onNavigate(currentIndex + 1)}
          className="absolute right-6 top-1/2 transform -translate-y-1/2 z-10 text-white hover:text-purple-400 transition-colors duration-200 bg-black/30 rounded-full p-3 backdrop-blur-sm"
        >
          <ChevronRight size={48} />
        </button>
      )}

      {/* Main Image */}
      <div className="relative max-w-5xl max-h-[80vh] mx-auto">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-[#9D2235] border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
        <img
          src={currentImage.src}
          alt={currentImage.alt}
          className="max-w-full max-h-[80vh] object-contain"
          onLoad={() => setIsLoading(false)}
          onError={() => setIsLoading(false)}
        />
        
        {/* Caption */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/60 to-transparent text-white p-6">
          <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">{currentImage.title}</h3>
          <p className="text-sm text-purple-200">
            {currentIndex + 1} of {images.length}
          </p>
        </div>
      </div>

      {/* Thumbnail Strip */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 max-w-4xl">
        <div className="flex space-x-3 overflow-x-auto p-4 bg-black/30 rounded-2xl backdrop-blur-sm">
          {images.map((image, index) => (
            <button
              key={image.id}
              onClick={() => onNavigate(index)}
              className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-3 transition-all duration-300 transform hover:scale-110 ${
                index === currentIndex 
                  ? 'border-purple-400 ring-4 ring-purple-400/50 scale-110' 
                  : 'border-white/40 hover:border-purple-300'
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Lightbox;