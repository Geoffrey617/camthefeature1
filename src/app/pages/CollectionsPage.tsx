import { motion } from 'motion/react';
import { CollectionShowcase } from '../components/CollectionShowcase';

export function CollectionsPage() {
  const collections = [
    {
      title: 'Street Essentials',
      description: 'Inspired by urban culture and modern street style. Each piece is designed to make a statement while maintaining ultimate comfort and versatility.',
      image: 'https://images.unsplash.com/photo-1634921276069-c24ba5d6b35c?w=1080&q=80',
    },
    {
      title: 'Timeless Classics',
      description: 'Refined simplicity meets contemporary design. Our classic collection features pieces that transcend trends and remain essential for years to come.',
      image: 'https://images.unsplash.com/photo-1632693217835-b482d9ca9ba0?w=1080&q=80',
    },
    {
      title: 'Premium Basics',
      description: 'Elevated everyday essentials crafted from the finest materials. The foundation of any sophisticated wardrobe.',
      image: 'https://images.unsplash.com/photo-1589351189946-b8eb5e170ba6?w=1080&q=80',
    },
  ];

  return (
    <div className="min-h-screen pt-40 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl mb-4">Our Collections</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Thoughtfully curated collections that define modern style and sophistication.
          </p>
        </motion.div>

        <div className="space-y-32">
          {collections.map((collection, index) => (
            <CollectionShowcase
              key={index}
              title={collection.title}
              description={collection.description}
              image={collection.image}
              reverse={index % 2 !== 0}
              index={index}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
