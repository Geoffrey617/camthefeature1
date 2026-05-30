import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { SkeletonLoader } from './SkeletonLoader';

interface Product3DProps {
  images: string[];
  title: string;
}

export function Product3D({ images, title }: Product3DProps) {
  const [currentAngle, setCurrentAngle] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const diff = e.clientX - startX;
    setCurrentAngle(prev => prev + diff * 0.5);
    setStartX(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const currentImageIndex = Math.floor((((currentAngle % 360) + 360) % 360) / (360 / images.length));

  return (
    <div className="relative w-full aspect-square">
      {isLoading ? (
        <div className="absolute inset-0 rounded-2xl overflow-hidden">
          <SkeletonLoader />
        </div>
      ) : (
        <motion.div
          className="w-full h-full cursor-grab active:cursor-grabbing select-none"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <img
            src={images[currentImageIndex]}
            alt={title}
            className="w-full h-full object-cover rounded-2xl shadow-2xl"
            draggable={false}
          />
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
            Drag to rotate
          </div>
        </motion.div>
      )}
    </div>
  );
}
