import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface FloatingBadgeProps {
  icon: LucideIcon;
  text: string;
  delay: number;
  position: { top?: string; bottom?: string; left?: string; right?: string };
}

export function FloatingBadge({ icon: Icon, text, delay, position }: FloatingBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.8 }}
      animate={{
        opacity: 1,
        y: [0, -10, 0],
        scale: 1,
      }}
      transition={{
        opacity: { duration: 0.6, delay },
        scale: { duration: 0.6, delay },
        y: {
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        }
      }}
      className="absolute z-10 bg-background/90 backdrop-blur-xl border border-border rounded-2xl px-4 py-3 shadow-2xl"
      style={position}
    >
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="w-4 h-4 text-primary" />
        </div>
        <span className="text-sm font-medium whitespace-nowrap">{text}</span>
      </div>
    </motion.div>
  );
}
