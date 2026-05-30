import { motion } from 'motion/react';
import { Star } from 'lucide-react';

interface TestimonialCardProps {
  name: string;
  role: string;
  content: string;
  rating: number;
  index: number;
}

export function TestimonialCard({ name, role, content, rating, index }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-2xl p-8 space-y-6"
    >
      <div className="flex gap-1">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} className="w-5 h-5 fill-current text-yellow-500" />
        ))}
      </div>
      <p className="text-lg leading-relaxed text-primary-foreground/80">{content}</p>
      <div>
        <p className="font-medium text-primary-foreground">{name}</p>
        <p className="text-sm text-primary-foreground/60">{role}</p>
      </div>
    </motion.div>
  );
}
