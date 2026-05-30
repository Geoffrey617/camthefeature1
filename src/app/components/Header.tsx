import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router';
import { ShoppingCart, User, Search, Menu, X, Heart, Package } from 'lucide-react';
import { getThemeAssetUrl } from '../lib/theme-assets';
import { SignInModal } from './SignInModal';
import { CartSidebar } from './CartSidebar';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'New Arrivals', badge: 'New', path: '/new-arrivals' },
    { label: 'Collections', badge: null, path: '/collections' },
    { label: 'Best Sellers', badge: null, path: '/best-sellers' },
    { label: 'About', badge: null, path: '/about' },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-xl border-b border-border shadow-lg'
            : 'bg-background/80 backdrop-blur-md border-b border-border/50'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/">
              <motion.div
                className="flex items-center"
                whileHover={{ scale: 1.02 }}
              >
                <img
                  src={getThemeAssetUrl('image.png')}
                  alt="CamFeature"
                  className="h-32 w-auto"
                />
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item, index) => (
                <Link key={item.label} to={item.path}>
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="relative px-4 py-2 group"
                  >
                    <span className="relative z-10 text-sm font-medium flex items-center gap-2">
                      {item.label}
                      {item.badge && (
                        <span className="px-2 py-0.5 bg-primary text-primary-foreground rounded-full text-xs">
                          {item.badge}
                        </span>
                      )}
                    </span>
                    <motion.div
                      className="absolute inset-0 bg-accent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                      layoutId="navHover"
                    />
                  </motion.div>
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Search */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="hidden md:flex items-center gap-2 px-4 py-2 hover:bg-accent rounded-xl transition-colors"
              >
                <Search className="w-4 h-4" />
                <span className="text-sm">Search</span>
              </motion.button>

              {/* Wishlist */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden sm:flex relative p-2.5 hover:bg-accent rounded-xl transition-colors group"
              >
                <Heart className="w-5 h-5 group-hover:fill-current group-hover:text-red-500 transition-all" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full flex items-center justify-center text-xs">
                  3
                </span>
              </motion.button>

              {/* Sign In */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsSignInOpen(true)}
                className="hidden sm:flex items-center gap-2 px-4 py-2.5 hover:bg-accent rounded-xl transition-colors border border-border/50"
              >
                <User className="w-4 h-4" />
                <span className="text-sm font-medium">Sign In</span>
              </motion.button>

              {/* Cart */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsCartOpen(true)}
                className="relative px-4 py-2.5 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors group"
              >
                <div className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  <span className="hidden sm:inline text-sm font-medium">Cart</span>
                </div>
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-red-600 to-primary text-white rounded-full flex items-center justify-center text-xs font-bold shadow-lg"
                >
                  2
                </motion.span>
              </motion.button>

              {/* Mobile Menu Toggle */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 hover:bg-accent rounded-xl transition-colors"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </motion.button>
            </div>
          </div>

          {/* Search Bar */}
          <AnimatePresence>
            {isSearchOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="pt-4">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search for products..."
                      className="w-full pl-12 pr-4 py-3 bg-accent rounded-xl border border-border focus:border-primary focus:outline-none transition-colors"
                      autoFocus
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Promotional Banner */}
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="border-t border-border/50 bg-gradient-to-r from-primary/5 via-red-600/5 to-primary/5"
        >
          <div className="max-w-7xl mx-auto px-6 py-2">
            <div className="flex items-center justify-center gap-2 text-sm">
              <Package className="w-4 h-4 text-primary" />
              <span className="text-muted-foreground">
                Free shipping on orders over{' '}
                <span className="font-semibold text-foreground">$100</span>
              </span>
              <span className="text-muted-foreground">•</span>
              <span className="text-muted-foreground">
                Shop now and save{' '}
                <span className="font-semibold text-foreground">20%</span>
              </span>
            </div>
          </div>
        </motion.div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-background border-l border-border z-50 lg:hidden overflow-y-auto"
            >
              <div className="p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">Menu</h2>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 hover:bg-accent rounded-lg transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <nav className="space-y-2">
                  {navItems.map((item, index) => (
                    <Link key={item.label} to={item.path} onClick={() => setIsMobileMenuOpen(false)}>
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="flex items-center justify-between p-4 hover:bg-accent rounded-xl transition-colors"
                      >
                        <span className="font-medium">{item.label}</span>
                        {item.badge && (
                          <span className="px-2 py-1 bg-primary text-primary-foreground rounded-full text-xs">
                            {item.badge}
                          </span>
                        )}
                      </motion.div>
                    </Link>
                  ))}
                </nav>

                <div className="space-y-3 pt-6 border-t border-border">
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setIsSignInOpen(true);
                    }}
                    className="w-full flex items-center gap-3 p-4 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors"
                  >
                    <User className="w-5 h-5" />
                    <span className="font-medium">Sign In / Register</span>
                  </button>
                  <button className="w-full flex items-center gap-3 p-4 border border-border rounded-xl hover:bg-accent transition-colors">
                    <Heart className="w-5 h-5" />
                    <span className="font-medium">Wishlist</span>
                    <span className="ml-auto px-2 py-1 bg-accent rounded-full text-xs">3</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Sign In Modal */}
      <SignInModal isOpen={isSignInOpen} onClose={() => setIsSignInOpen(false)} />

      {/* Cart Sidebar */}
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
