import { Instagram, Twitter, Facebook, Mail } from 'lucide-react';
import { getThemeAssetUrl } from '../lib/theme-assets';

export function Footer() {
  return (
    <footer className="bg-foreground text-background mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="mb-6">
              <img
                src={getThemeAssetUrl('image.png')}
                alt="CamFeature"
                className="h-24 w-auto brightness-0 invert"
              />
            </div>
            <p className="text-background/70 leading-relaxed">
              Premium merchandise crafted with attention to detail and designed for those who appreciate quality.
            </p>
          </div>

          <div>
            <h4 className="mb-6">Shop</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-background/70 hover:text-background transition-colors">New Arrivals</a></li>
              <li><a href="#" className="text-background/70 hover:text-background transition-colors">Best Sellers</a></li>
              <li><a href="#" className="text-background/70 hover:text-background transition-colors">Collections</a></li>
              <li><a href="#" className="text-background/70 hover:text-background transition-colors">Sale</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6">Support</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-background/70 hover:text-background transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-background/70 hover:text-background transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="text-background/70 hover:text-background transition-colors">Size Guide</a></li>
              <li><a href="#" className="text-background/70 hover:text-background transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6">Newsletter</h4>
            <p className="text-background/70 mb-4">
              Subscribe to get special offers and updates.
            </p>
            <div className="flex gap-2 mb-6">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 rounded-lg bg-background/10 border border-background/20 text-background placeholder:text-background/50 focus:outline-none focus:border-primary"
              />
              <button className="p-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                <Mail className="w-5 h-5" />
              </button>
            </div>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 hover:bg-primary flex items-center justify-center transition-colors group">
                <Instagram className="w-5 h-5 group-hover:text-primary-foreground transition-colors" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 hover:bg-primary flex items-center justify-center transition-colors group">
                <Twitter className="w-5 h-5 group-hover:text-primary-foreground transition-colors" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 hover:bg-primary flex items-center justify-center transition-colors group">
                <Facebook className="w-5 h-5 group-hover:text-primary-foreground transition-colors" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-background/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-background/60 text-sm">
            © 2026 CamFeature. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-background/60 hover:text-background transition-colors">Privacy Policy</a>
            <a href="#" className="text-background/60 hover:text-background transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
