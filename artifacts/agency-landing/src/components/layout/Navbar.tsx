import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

export function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setScrolled(latest > 50);
  });

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 transition-colors duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-md border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="font-display font-bold text-xl tracking-wider text-white">
        MERIDIAN
      </div>

      <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
        <button onClick={() => scrollTo("about")} className="hover:text-white transition-colors">About</button>
        <button onClick={() => scrollTo("work")} className="hover:text-white transition-colors">Work</button>
        <button onClick={() => scrollTo("services")} className="hover:text-white transition-colors">Services</button>
      </nav>

      <button onClick={() => scrollTo("contact")} className="px-5 py-2.5 bg-white text-black font-semibold text-sm hover:bg-primary hover:text-white transition-colors duration-300">
        Let's Talk
      </button>
    </motion.header>
  );
}
