import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface CollectionShowcaseProps {
  title: string;
  description: string;
  image: string;
  reverse?: boolean;
  index: number;
}

export function CollectionShowcase({ title, description, image, reverse = false, index }: CollectionShowcaseProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      className={`grid lg:grid-cols-2 gap-12 items-center ${reverse ? 'lg:grid-flow-dense' : ''}`}
    >
      <div className={`space-y-6 ${reverse ? 'lg:col-start-2' : ''}`}>
        <h3 className="text-4xl">{title}</h3>
        <p className="text-xl text-muted-foreground leading-relaxed">{description}</p>
        <button className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors group">
          Explore Collection
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
      <div className={`relative aspect-[4/3] rounded-2xl overflow-hidden ${reverse ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
    </motion.div>
  );
}
