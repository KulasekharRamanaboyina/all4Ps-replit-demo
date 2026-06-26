import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { About } from "@/components/sections/About";
import { Work } from "@/components/sections/Work";
import { Services } from "@/components/sections/Services";
import { Testimonial } from "@/components/sections/Testimonial";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Work />
      <Services />
      <Testimonial />

      {/* CTA Band */}
      <section className="py-32 px-6 md:px-12 text-center bg-primary text-black">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto flex flex-col items-center"
        >
          <h2 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tight mb-12">
            Ready to build something great?
          </h2>
          <Link
            href="/contact"
            data-testid="cta-start-conversation"
            className="px-10 py-5 bg-black text-white font-semibold text-xl hover:bg-white hover:text-black transition-colors duration-300 uppercase tracking-widest inline-flex items-center gap-4 group"
          >
            Start the Conversation
            <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
