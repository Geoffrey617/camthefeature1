import { motion } from 'motion/react';
import { Award, Users, Leaf, Heart } from 'lucide-react';

export function AboutPage() {
  const values = [
    {
      icon: Award,
      title: 'Quality First',
      description: 'We never compromise on quality. Every product is crafted with precision and care.',
    },
    {
      icon: Users,
      title: 'Customer Focused',
      description: 'Your satisfaction is our priority. We listen, adapt, and deliver excellence.',
    },
    {
      icon: Leaf,
      title: 'Sustainable',
      description: 'Committed to ethical production and environmentally conscious practices.',
    },
    {
      icon: Heart,
      title: 'Passion Driven',
      description: 'We love what we do, and it shows in every piece we create.',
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
          <h1 className="text-5xl mb-6">About CamFeature</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Founded with a vision to redefine premium apparel, CamFeature combines timeless design
            with modern craftsmanship. We believe that quality clothing should be accessible,
            sustainable, and made to last.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1634921276069-c24ba5d6b35c?w=1080&q=80"
                alt="About CamFeature"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl">Our Story</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                What started as a small project in 2020 has grown into a brand trusted by thousands.
                We saw a gap in the market for truly premium t-shirts that didn't compromise on
                comfort, style, or sustainability.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Today, CamFeature represents more than just clothing—it's a commitment to excellence,
                a dedication to our customers, and a promise to create products that stand the test of time.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-4xl text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-6 rounded-2xl border border-border hover:border-primary/20 hover:bg-accent/50 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-accent rounded-3xl p-12 text-center"
        >
          <h2 className="text-4xl mb-6">Join Our Journey</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Become part of a community that values quality, sustainability, and timeless style.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors">
              Shop Collection
            </button>
            <button className="px-8 py-4 border border-border rounded-xl hover:bg-background transition-colors">
              Contact Us
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
