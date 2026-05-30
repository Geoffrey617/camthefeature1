import { motion } from 'motion/react';
import { ProductCard } from '../components/ProductCard';

export function NewArrivalsPage() {
  const newProducts = [
    { image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=1080&q=80', title: 'Essential Black Tee', price: 45 },
    { image: 'https://images.unsplash.com/photo-1571455786673-9d9d6c194f90?w=1080&q=80', title: 'Classic Crew Neck', price: 52 },
    { image: 'https://images.unsplash.com/photo-1618453292507-4959ece6429e?w=1080&q=80', title: 'Urban Fit Tee', price: 48 },
    { image: 'https://images.unsplash.com/photo-1627225925683-1da7021732ea?w=1080&q=80', title: 'Premium Cotton Blend', price: 58 },
    { image: 'https://images.unsplash.com/photo-1618453292610-4119319e5ac7?w=1080&q=80', title: 'Minimalist Essential', price: 42 },
    { image: 'https://images.unsplash.com/photo-1610502778270-c5c6f4c7d575?w=1080&q=80', title: 'Signature Collection', price: 65 },
    { image: 'https://images.unsplash.com/photo-1726140872004-850c80900ae3?w=1080&q=80', title: 'Streetwear Essential', price: 55 },
    { image: 'https://images.unsplash.com/photo-1654570818480-54524bf0186b?w=1080&q=80', title: 'Designer Limited Edition', price: 75 },
    { image: 'https://images.unsplash.com/photo-1714249090984-cbc595b0f3b8?w=1080&q=80', title: 'Contemporary Fit', price: 50 },
  ];

  return (
    <div className="min-h-screen pt-40 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm mb-6">
            <span className="font-medium">New</span>
          </div>
          <h1 className="text-5xl mb-4">New Arrivals</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover our latest premium t-shirt collection. Fresh styles designed for modern living.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {newProducts.map((product, index) => (
            <ProductCard
              key={index}
              image={product.image}
              title={product.title}
              price={product.price}
              index={index}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
