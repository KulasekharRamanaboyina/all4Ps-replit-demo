import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";
import { FAQ } from "@/components/sections/FAQ";

const servicesFAQs = [
  {
    question: "How do I know which service is right for me?",
    answer: "Most clients come in knowing they have a problem, not necessarily which service solves it. We start every engagement with a discovery conversation to understand the real underlying challenge — then we recommend a scope. You don't need to know if you need 'Brand Identity' or 'Digital Experience' before you reach out."
  },
  {
    question: "Do you offer retainer arrangements?",
    answer: "Yes. For clients who need ongoing creative and engineering support, we offer monthly retainers starting from 20 hours per month. Retainers give you priority scheduling and a dedicated team that already understands your brand. Most of our long-term clients start with a project engagement and move to a retainer after launch."
  },
  {
    question: "Who owns the work once a project is complete?",
    answer: "You do — entirely. Upon final payment, all deliverables, source files, design assets, and code repositories transfer to you. We retain the right to display finished work in our portfolio (unless you request otherwise), but you own everything we create."
  },
  {
    question: "Do you work with clients outside your listed services?",
    answer: "Our four core disciplines cover the vast majority of client needs, but we occasionally take on adjacent work — editorial campaigns, spatial design direction, product naming — when it intersects with our strengths. If you have something unconventional, bring it to us."
  },
  {
    question: "Can I engage you for just one part of a project?",
    answer: "Absolutely. While we deliver the strongest results when involved end-to-end, we understand that some clients have existing partners or internal teams. We can plug into your workflow as strategic creative direction, design-only, or engineering-only — whatever the project requires."
  }
];

const expandedServices = [
  {
    num: "01",
    title: "Brand Identity",
    desc: "Positioning, visual language, and narrative. We build brands that command attention and stand the test of time.",
    deliverables: ["Brand Strategy & Positioning", "Logo & Visual Identity System", "Typography & Color Direction", "Brand Guidelines", "Verbal Identity & Tone of Voice"]
  },
  {
    num: "02",
    title: "Digital Experience",
    desc: "Websites and platforms that feel alive. Cinematic interactions paired with uncompromising usability.",
    deliverables: ["UX/UI Design", "Information Architecture", "Prototyping & Testing", "Design Systems", "E-Commerce Experience"]
  },
  {
    num: "03",
    title: "Creative Engineering",
    desc: "Robust, scalable, and blazingly fast architectures. We bridge the gap between radical design and modern tech.",
    deliverables: ["Frontend Architecture", "Full-Stack Development", "Headless CMS Integration", "Performance Optimization", "Creative WebGL/Three.js"]
  },
  {
    num: "04",
    title: "Motion & Content",
    desc: "3D visualization, scroll storytelling, and micro-interactions that elevate your product from functional to unforgettable.",
    deliverables: ["3D Animation & Rendering", "Interaction Design", "Video Production", "Art Direction", "Micro-interactions"]
  },
];

export default function ServicesPage() {
  const [openService, setOpenService] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-background text-foreground pt-32">
      <Navbar />
      
      {/* Hero */}
      <section className="px-6 md:px-12 py-12 md:py-24 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <h1 className="font-display text-5xl md:text-8xl font-bold text-white uppercase tracking-tight mb-6">What We Do</h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl font-light">
            We operate at the intersection of radical aesthetics and robust engineering. Our capabilities span the entire digital lifecycle.
          </p>
        </motion.div>

        <div className="border-t border-white/10 mt-24">
          {expandedServices.map((service, index) => (
            <motion.div
              key={service.num}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onClick={() => setOpenService(openService === service.num ? null : service.num)}
              className="group border-b border-white/10 py-10 md:py-16 cursor-pointer hover:bg-white/[0.02] transition-colors"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 px-4 md:px-0">
                <div className="md:col-span-2 text-xl font-medium text-muted-foreground group-hover:text-primary transition-colors">
                  {service.num}
                </div>
                <div className="md:col-span-4">
                  <h4 className="font-display text-3xl font-bold text-white">{service.title}</h4>
                </div>
                <div className="md:col-span-6">
                  <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                    {service.desc}
                  </p>
                  
                  <AnimatePresence>
                    {openService === service.num && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-6 pb-4 border-t border-white/10 mt-6">
                          <ul className="space-y-4 mb-8">
                            {service.deliverables.map((item, i) => (
                              <li key={i} className="flex items-center gap-3 text-white">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                                {item}
                              </li>
                            ))}
                          </ul>
                          <Link href="/contact" className="inline-block px-6 py-3 bg-white text-black font-semibold text-sm hover:bg-primary hover:text-white transition-colors duration-300">
                            Start a Project
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="py-32 px-6 md:px-12 bg-black">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-24"
          >
            <h2 className="text-sm font-medium tracking-widest text-primary uppercase mb-4">Process</h2>
            <h3 className="font-display text-4xl md:text-6xl font-bold text-white uppercase tracking-tight">How We Work</h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
            <div className="hidden md:block absolute top-[28px] left-0 w-full h-[1px] bg-white/10" />
            
            {[
              { num: "01", title: "Discovery", desc: "We ask the uncomfortable questions." },
              { num: "02", title: "Strategy", desc: "A roadmap built around your goals, not our templates." },
              { num: "03", title: "Craft", desc: "Every pixel deliberate. Every interaction weighted." },
              { num: "04", title: "Launch", desc: "We don't disappear at launch. We measure, iterate, and grow." }
            ].map((step, i) => (
              <motion.div 
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative z-10"
              >
                <div className="w-14 h-14 bg-background border border-white/20 rounded-full flex items-center justify-center text-primary font-display font-bold text-xl mb-8">
                  {step.num}
                </div>
                <h4 className="font-display text-2xl font-bold text-white mb-4">{step.title}</h4>
                <p className="text-muted-foreground">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Philosophy */}
      <section className="py-32 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl font-bold text-white leading-tight mb-12"
          >
            We don't publish rates. Every engagement is scoped to what you actually need, not a generic package.
          </motion.h2>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link href="/contact" className="inline-block px-8 py-4 bg-primary text-white font-semibold text-lg hover:bg-white hover:text-black transition-colors duration-300">
              Discuss Your Project
            </Link>
          </motion.div>
        </div>
      </section>

      <FAQ items={servicesFAQs} />
      <Footer />
    </main>
  );
}
