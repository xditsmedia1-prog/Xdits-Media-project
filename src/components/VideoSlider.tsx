import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

interface Video {
  title: string;
  desc: string;
  url: string;
}

interface VideoSliderProps {
  isOpen: boolean;
  onClose: () => void;
  videos: Video[];
  categoryTitle: string;
}

export default function VideoSlider({ isOpen, onClose, videos, categoryTitle }: VideoSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!isOpen) return null;

  const nextVideo = () => setCurrentIndex((prev) => (prev + 1) % videos.length);
  const prevVideo = () => setCurrentIndex((prev) => (prev - 1 + videos.length) % videos.length);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-8"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative w-full max-w-6xl bg-secondary-bg rounded-2xl overflow-hidden shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-10 bg-linear-to-b from-black/80 to-transparent">
            <div>
              <h3 className="text-xl font-bold text-white">{categoryTitle}</h3>
              <p className="text-sm text-gray-300">{videos[currentIndex].title}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Video Player */}
          <div className="aspect-video w-full bg-black flex items-center justify-center">
            <iframe
              src={`${videos[currentIndex].url}?autoplay=1`}
              title={videos[currentIndex].title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          {/* Controls */}
          <div className="p-6 bg-secondary-bg flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={prevVideo}
                className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
              >
                <ChevronLeft size={24} />
              </button>
              <span className="text-lg font-mono">
                {currentIndex + 1} <span className="text-gray-500">/</span> {videos.length}
              </span>
              <button
                onClick={nextVideo}
                className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="flex space-x-2 overflow-x-auto pb-2 max-w-full">
              {videos.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-10 h-10 rounded-md flex items-center justify-center text-sm font-bold transition-all ${
                    currentIndex === idx
                      ? 'bg-accent-purple text-white scale-110'
                      : 'bg-white/5 text-gray-400 hover:bg-white/10'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
