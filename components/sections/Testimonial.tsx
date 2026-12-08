"use client";

import { motion } from "framer-motion";

export function Testimonial() {
  return (
    <section className="py-32 px-6 md:px-12 bg-black border-y border-white/10 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        >
          <div className="text-primary text-6xl md:text-8xl font-serif mb-6 leading-none">&quot;</div>
          <h3 className="font-display text-2xl md:text-4xl lg:text-5xl font-medium text-white leading-tight mb-12">
            Meridian didn&apos;t just build our digital presence. They redefined how our market perceives us. The craftsmanship is simply uncompromising.
          </h3>
          
          <div className="flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-white/10 mb-4 overflow-hidden">
              <img 
                src="https://api.dicebear.com/7.x/notionists/svg?seed=Marcus" 
                alt="Marcus V." 
                className="w-full h-full object-cover grayscale opacity-80"
              />
            </div>
            <div className="text-white font-bold tracking-wide uppercase">Marcus V.</div>
            <div className="text-sm text-muted-foreground">Chief Marketing Officer, Vesper</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
