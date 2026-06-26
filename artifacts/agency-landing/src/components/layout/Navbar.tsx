import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "wouter";
import { Menu, X, ArrowUp } from "lucide-react";

export function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
    setShowScrollTop(latest > 400);
  });

  const navItems = [
    { label: "Work", path: "/work" },
    { label: "Services", path: "/services" },
    { label: "About", path: "/about" },
    { label: "Blog", path: "/blog" },
    { label: "Case Studies", path: "/case-studies" },
  ];

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Sticky Navbar — always visible */}
      <motion.header
        initial={{ y: 0 }}
        className={`fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 transition-colors duration-300 ${
          scrolled || mobileMenuOpen
            ? "bg-background/90 backdrop-blur-md border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        <Link href="/" className="font-display font-bold text-xl tracking-wider text-white z-50">
          MERIDIAN
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={`transition-colors duration-200 ${
                location.startsWith(item.path)
                  ? "text-white"
                  : "text-muted-foreground hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link
            href="/contact"
            className="px-5 py-2.5 bg-white text-black font-semibold text-sm hover:bg-primary hover:text-white transition-colors duration-300 inline-block"
          >
            Let's Talk
          </Link>
        </div>

        <button
          data-testid="mobile-menu-toggle"
          className="md:hidden text-white z-50 p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-background pt-24 px-6 pb-6 flex flex-col justify-between md:hidden"
          >
            <nav className="flex flex-col gap-6 text-3xl font-display font-bold uppercase tracking-tight mt-12">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={item.path}
                    className={`${location.startsWith(item.path) ? "text-primary" : "text-white"}`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <Link
                href="/contact"
                className="block text-center w-full px-5 py-4 bg-white text-black font-semibold text-lg hover:bg-primary hover:text-white transition-colors duration-300 uppercase tracking-widest"
              >
                Let's Talk
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll-to-Top Button — bottom-left, orange */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            key="scroll-top"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={scrollToTop}
            data-testid="scroll-to-top"
            className="fixed bottom-8 left-8 z-50 w-12 h-12 bg-primary text-white flex items-center justify-center hover:bg-primary/80 transition-colors duration-200 shadow-lg shadow-primary/30"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
