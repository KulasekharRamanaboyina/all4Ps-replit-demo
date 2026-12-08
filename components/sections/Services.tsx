"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const services = [
  {
    num: "01",
    title: "Brand Identity",
    desc: "Positioning, visual language, and narrative. We build brands that command attention and stand the test of time.",
  },
  {
    num: "02",
    title: "Digital Experience",
    desc: "Websites and platforms that feel alive. Cinematic interactions paired with uncompromising usability.",
  },
  {
    num: "03",
    title: "Creative Engineering",
    desc: "Robust, scalable, and blazingly fast architectures. We bridge the gap between radical design and modern tech.",
  },
  {
    num: "04",
    title: "Motion & Content",
    desc: "3D visualization, scroll storytelling, and micro-interactions that elevate your product from functional to unforgettable.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="mb-16"
        >
          <h2 className="text-sm font-medium tracking-widest text-primary uppercase mb-4">Capabilities</h2>
          <h3 className="font-display text-4xl md:text-6xl font-bold text-white uppercase tracking-tight">What We Do</h3>
        </motion.div>

        <div className="border-t border-white/10">
          {services.map((service, index) => (
            <motion.div
              key={service.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group border-b border-white/10 py-10 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 hover:bg-white/[0.02] transition-colors"
            >
              <div className="md:col-span-2 text-xl font-medium text-muted-foreground group-hover:text-primary transition-colors">
                {service.num}
              </div>
              <div className="md:col-span-4">
                <h4 className="font-display text-3xl font-bold text-white">{service.title}</h4>
              </div>
              <div className="md:col-span-6 flex flex-col md:flex-row gap-6 md:items-start md:justify-between">
                <p className="text-lg text-muted-foreground leading-relaxed">{service.desc}</p>
                <Link
                  href="/services"
                  className="shrink-0 p-3 rounded-full bg-white/5 border border-white/10 group-hover:bg-primary group-hover:border-primary transition-all duration-300"
                >
                  <ArrowRight className="w-5 h-5 text-white group-hover:text-primary-foreground group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
