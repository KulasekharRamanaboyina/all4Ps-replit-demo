"use client";

import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer id="contact" className="pt-32 pb-12 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="flex flex-col md:flex-row justify-between items-start gap-12 border-b border-white/10 pb-24"
        >
          <div className="max-w-2xl">
            <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white uppercase tracking-tight leading-[0.9] mb-8">
              Let&apos;s Build <br />
              <span className="text-primary">Something</span>
            </h2>
            <a
              href="mailto:hello@meridian.studio"
              className="inline-block text-2xl md:text-3xl text-muted-foreground hover:text-white border-b border-muted-foreground hover:border-white transition-all duration-300 pb-1"
            >
              hello@meridian.studio
            </a>
          </div>

          <div className="grid grid-cols-2 gap-12 md:gap-24">
            <div className="flex flex-col gap-4 text-lg">
              <div className="font-medium text-white mb-2 uppercase tracking-widest text-sm">Socials</div>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Instagram</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Twitter (X)</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">LinkedIn</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Behance</a>
            </div>
            <div className="flex flex-col gap-4 text-lg">
              <div className="font-medium text-white mb-2 uppercase tracking-widest text-sm">Offices</div>
              <div className="text-muted-foreground">
                <p className="text-white">New York</p>
                <p className="text-sm mt-1">100 Broadway,<br />NY 10005</p>
              </div>
              <div className="text-muted-foreground mt-4">
                <p className="text-white">London</p>
                <p className="text-sm mt-1">Shoreditch High St,<br />E1 6PQ</p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Meridian Studio. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
