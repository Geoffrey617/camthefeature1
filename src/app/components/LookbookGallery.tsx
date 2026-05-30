import { motion } from 'motion/react';

interface LookbookImage {
  url: string;
  title: string;
}

interface LookbookGalleryProps {
  images: LookbookImage[];
}

export function LookbookGallery({ images }: LookbookGalleryProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {images.map((image, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: index * 0.05 }}
          className="group relative aspect-[3/4] rounded-xl overflow-hidden cursor-pointer"
        >
          <img
            src={image.url}
            alt={image.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p className="text-white text-sm">{image.title}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
