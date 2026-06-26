import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { About } from "@/components/sections/About";
import { Work } from "@/components/sections/Work";
import { Services } from "@/components/sections/Services";
import { Testimonial } from "@/components/sections/Testimonial";
import { Footer } from "@/components/sections/Footer";
import { FAQ } from "@/components/sections/FAQ";
import { Navbar } from "@/components/layout/Navbar";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";

const homeFAQs = [
  {
    question: "What kind of companies do you work with?",
    answer: "We work with ambitious founders, CMOs, and product leaders at companies ranging from well-funded startups to established enterprises. Our sweet spot is companies that have outgrown their current digital presence and need a partner who can think strategically while executing at the highest craft level."
  },
  {
    question: "How long does a typical project take?",
    answer: "Scope determines timeline. A brand identity engagement typically runs 6–10 weeks. A full digital experience — design through engineering — is usually 12–20 weeks. We don't rush craft, but we also don't pad timelines. Every project gets a clear milestone map from kickoff."
  },
  {
    question: "Do you publish your pricing?",
    answer: "We don't publish fixed rates because every engagement is scoped to what you actually need — not a pre-packaged tier. Engagements typically start at $25,000. Reach out and we'll give you a straight answer on what your project would require within 24 hours."
  },
  {
    question: "Can you handle both design and engineering?",
    answer: "Yes — and this is one of our core strengths. Most agencies hand off between design and development teams, creating costly gaps. At Meridian, design and engineering work in the same room from day one. The result is work that is as technically sound as it is visually distinctive."
  },
  {
    question: "What does the onboarding process look like?",
    answer: "It starts with a 30-minute discovery call where we learn about your goals, constraints, and timeline. If there's a fit, we produce a tailored proposal within a week. Once agreed, we kick off with an intensive strategy session before a single pixel is pushed."
  }
];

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

      <FAQ items={homeFAQs} />
      <Footer />
    </main>
  );
}
