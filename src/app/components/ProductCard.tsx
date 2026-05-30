import { motion } from 'motion/react';
import { ShoppingBag } from 'lucide-react';

interface ProductCardProps {
  image: string;
  title: string;
  price: number;
  index: number;
}

export function ProductCard({ image, title, price, index }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
    >
      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-muted">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <button className="w-full bg-white text-black py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-white/90 transition-colors">
              <ShoppingBag className="w-5 h-5" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
      <div className="mt-4 space-y-1">
        <h3 className="text-lg">{title}</h3>
        <p className="text-muted-foreground">${price}</p>
      </div>
    </motion.div>
  );
}
