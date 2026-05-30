import { motion } from 'motion/react';
import { Product3D } from './Product3D';
import { FloatingBadge } from './FloatingBadge';
import { AnimatedBackground } from './AnimatedBackground';
import { Star, Award, TrendingUp, Users, Shield } from 'lucide-react';

interface HeroSectionProps {
  heroImages: string[];
}

export function HeroSection({ heroImages }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-12 overflow-hidden">
      <AnimatedBackground />

      <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-full text-sm backdrop-blur-sm"
          >
            <Star className="w-4 h-4 fill-current text-primary" />
            <span className="font-medium">New Collection 2026</span>
            <span className="px-2 py-0.5 bg-primary text-primary-foreground rounded-full text-xs">New</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h1 className="text-5xl lg:text-6xl tracking-tight leading-[0.95] mb-4">
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                Premium
              </motion.span>
              <motion.span
                className="block bg-gradient-to-r from-primary via-red-600 to-primary bg-clip-text text-transparent"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                Merchandise
              </motion.span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg text-muted-foreground max-w-lg leading-relaxed"
          >
            Crafted with precision. Designed for comfort. Built to last.{' '}
            <span className="text-foreground font-medium">Experience the difference of quality.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-wrap gap-3 pt-2"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-8 py-3.5 bg-primary text-primary-foreground rounded-xl overflow-hidden shadow-2xl shadow-primary/30"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary via-red-600 to-primary"
                animate={{
                  x: ['-100%', '100%'],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
              <span className="relative z-10 font-medium">
                Shop Collection
              </span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3.5 border-2 border-border rounded-xl hover:bg-accent transition-colors font-medium"
            >
              Learn More
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex items-center gap-6 pt-4"
          >
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.9 + i * 0.1 }}
                  className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-secondary border-2 border-background"
                />
              ))}
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Trusted by</p>
              <p className="font-medium text-sm">10,000+ Customers</p>
            </div>
          </motion.div>
        </motion.div>

        <div className="relative lg:h-[500px] flex items-center justify-center">
          <FloatingBadge
            icon={Award}
            text="Award Winning"
            delay={1.2}
            position={{ top: '10%', right: '-5%' }}
          />
          <FloatingBadge
            icon={TrendingUp}
            text="Best Seller"
            delay={1.4}
            position={{ top: '40%', left: '-5%' }}
          />
          <FloatingBadge
            icon={Users}
            text="10K+ Happy Customers"
            delay={1.6}
            position={{ bottom: '30%', right: '-5%' }}
          />
          <FloatingBadge
            icon={Shield}
            text="Quality Guarantee"
            delay={1.8}
            position={{ bottom: '10%', left: '5%' }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="w-full max-w-xl relative"
          >
            <motion.div
              className="absolute -inset-4 bg-gradient-to-r from-primary/30 via-red-600/30 to-secondary/30 rounded-3xl blur-3xl"
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <Product3D images={heroImages} title="Premium T-Shirt Collection" />
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-6 h-10 border-2 border-primary/30 rounded-full flex justify-center pt-2"
        >
          <motion.div
            animate={{ opacity: [0, 1, 0], y: [0, 10, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-1.5 h-1.5 bg-primary rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
