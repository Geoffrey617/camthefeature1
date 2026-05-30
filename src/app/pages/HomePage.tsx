import { motion } from 'motion/react';
import { HeroSection } from '../components/HeroSection';
import { ProductCard } from '../components/ProductCard';
import { TestimonialCard } from '../components/TestimonialCard';
import { CollectionShowcase } from '../components/CollectionShowcase';
import { FeatureCard } from '../components/FeatureCard';
import { LookbookGallery } from '../components/LookbookGallery';
import { Truck, Shield, Sparkles, Leaf, Award, Heart } from 'lucide-react';

export function HomePage() {
  const heroImages = [
    'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=1080&q=80',
    'https://images.unsplash.com/photo-1571455786673-9d9d6c194f90?w=1080&q=80',
    'https://images.unsplash.com/photo-1610502778270-c5c6f4c7d575?w=1080&q=80',
  ];

  const products = [
    {
      image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=1080&q=80',
      title: 'Essential Black Tee',
      price: 45,
    },
    {
      image: 'https://images.unsplash.com/photo-1571455786673-9d9d6c194f90?w=1080&q=80',
      title: 'Classic Crew Neck',
      price: 52,
    },
    {
      image: 'https://images.unsplash.com/photo-1618453292507-4959ece6429e?w=1080&q=80',
      title: 'Urban Fit Tee',
      price: 48,
    },
    {
      image: 'https://images.unsplash.com/photo-1627225925683-1da7021732ea?w=1080&q=80',
      title: 'Premium Cotton Blend',
      price: 58,
    },
    {
      image: 'https://images.unsplash.com/photo-1618453292610-4119319e5ac7?w=1080&q=80',
      title: 'Minimalist Essential',
      price: 42,
    },
    {
      image: 'https://images.unsplash.com/photo-1610502778270-c5c6f4c7d575?w=1080&q=80',
      title: 'Signature Collection',
      price: 65,
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'Fashion Blogger',
      content: 'The quality is absolutely outstanding. These shirts have become my go-to for every occasion. Worth every penny.',
      rating: 5,
    },
    {
      name: 'James Chen',
      role: 'Creative Director',
      content: 'Finally found a brand that understands the perfect balance between style and comfort. The fit is impeccable.',
      rating: 5,
    },
    {
      name: 'Emma Rodriguez',
      role: 'Entrepreneur',
      content: 'I\'ve purchased from many premium brands, but CamFeature stands out. The attention to detail is remarkable.',
      rating: 5,
    },
  ];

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
  ];

  const features = [
    {
      icon: Truck,
      title: 'Free Shipping',
      description: 'Free worldwide shipping on all orders over $100. Fast and reliable delivery.',
    },
    {
      icon: Shield,
      title: 'Secure Payment',
      description: 'Your payment information is protected with industry-leading encryption.',
    },
    {
      icon: Sparkles,
      title: 'Premium Quality',
      description: 'Every product undergoes rigorous quality control before reaching you.',
    },
    {
      icon: Leaf,
      title: 'Sustainable',
      description: 'Committed to ethical production and environmentally conscious practices.',
    },
    {
      icon: Award,
      title: 'Award Winning',
      description: 'Recognized for excellence in design and customer satisfaction.',
    },
    {
      icon: Heart,
      title: 'Customer Love',
      description: 'Join thousands of satisfied customers who trust our brand.',
    },
  ];

  const lookbookImages = [
    { url: 'https://images.unsplash.com/photo-1589351189946-b8eb5e170ba6?w=1080&q=80', title: 'Urban Chic' },
    { url: 'https://images.unsplash.com/photo-1617690033147-ce6b332d677b?w=1080&q=80', title: 'Color Pop' },
    { url: 'https://images.unsplash.com/photo-1685464583529-7f527c50e22f?w=1080&q=80', title: 'Modern Edge' },
    { url: 'https://images.unsplash.com/photo-1685464670063-2cbac395fc24?w=1080&q=80', title: 'Sophisticated' },
    { url: 'https://images.unsplash.com/photo-1685464520580-ba29348b6117?w=1080&q=80', title: 'Professional' },
    { url: 'https://images.unsplash.com/photo-1685464746095-e81447099a12?w=1080&q=80', title: 'Casual Luxe' },
    { url: 'https://images.unsplash.com/photo-1685464781846-c82fe1bd7ada?w=1080&q=80', title: 'Statement' },
    { url: 'https://images.unsplash.com/photo-1685464670752-e4b571ea1464?w=1080&q=80', title: 'Timeless' },
  ];

  return (
    <>
      <HeroSection heroImages={heroImages} />

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="px-6 py-20"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl mb-3">Featured Products</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover our carefully curated selection of premium t-shirts designed for the modern wardrobe.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, index) => (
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
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="px-6 py-16"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl mb-3">Why Choose CamFeature</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Experience the difference that comes with true craftsmanship and attention to detail.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                index={index}
              />
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="px-6 py-20 bg-accent"
      >
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl"
          >
            Quality You Can Feel
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-muted-foreground leading-relaxed"
          >
            Every piece is meticulously crafted using premium materials and sustainable practices.
            We believe in creating apparel that not only looks good but feels exceptional and lasts for years.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8"
          >
            <div className="space-y-2">
              <h3 className="text-3xl">100%</h3>
              <p className="text-muted-foreground">Premium Cotton</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-3xl">Sustainable</h3>
              <p className="text-muted-foreground">Ethical Production</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-3xl">Lifetime</h3>
              <p className="text-muted-foreground">Quality Guarantee</p>
            </div>
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="px-6 py-20"
      >
        <div className="max-w-7xl mx-auto space-y-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl mb-3">Our Collections</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Thoughtfully curated collections that define modern style and sophistication.
            </p>
          </motion.div>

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
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="px-6 py-20 bg-foreground text-background"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl mb-3">What Our Customers Say</h2>
            <p className="text-background/70 text-lg max-w-2xl mx-auto">
              Join thousands of satisfied customers who have elevated their wardrobes.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                name={testimonial.name}
                role={testimonial.role}
                content={testimonial.content}
                rating={testimonial.rating}
                index={index}
              />
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="px-6 py-20 bg-accent"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl mb-3">Lookbook 2026</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Get inspired by our latest styling ideas and discover new ways to wear your favorites.
            </p>
          </motion.div>

          <LookbookGallery images={lookbookImages} />
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="px-6 py-20"
      >
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl"
          >
            Ready to Elevate Your Style?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto"
          >
            Experience the difference of premium merchandise. Shop our collections today and discover why thousands trust CamFeature for quality that lasts.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
          >
            <button className="px-10 py-4 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors text-lg">
              Shop All Products
            </button>
            <button className="px-10 py-4 border border-border rounded-xl hover:bg-accent transition-colors text-lg">
              View Lookbook
            </button>
          </motion.div>
        </div>
      </motion.section>
    </>
  );
}
