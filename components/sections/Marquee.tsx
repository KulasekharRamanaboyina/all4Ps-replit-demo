"use client";

import { motion } from "framer-motion";

const items = [
  "STRATEGY",
  "DESIGN",
  "ENGINEERING",
  "MOTION",
  "BRANDING",
  "WEB3",
  "STRATEGY",
  "DESIGN",
  "ENGINEERING",
  "MOTION",
  "BRANDING",
  "WEB3",
];

export function Marquee() {
  return (
    <section className="py-8 border-y border-white/10 bg-black overflow-hidden flex items-center">
      <div className="flex w-[200%]">
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: [0, "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 20,
          }}
        >
          {items.map((item, i) => (
            <div key={i} className="flex items-center">
              <span className="font-display text-4xl md:text-6xl font-bold text-transparent px-8" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.2)" }}>
                {item}
              </span>
              <span className="text-primary text-3xl">•</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
