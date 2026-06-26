import { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";
import { FAQ } from "@/components/sections/FAQ";

const caseStudyFAQs = [
  {
    question: "How do you measure the success of a project?",
    answer: "We agree on success metrics at the start of every engagement — before any design work begins. Depending on the project, these might include conversion rates, time-on-site, brand recall scores, revenue attributed to a new platform, or user satisfaction. We revisit these metrics at 30, 60, and 90 days post-launch."
  },
  {
    question: "Are all client results publicly shareable?",
    answer: "Not all — some clients operate in competitive markets where specific metrics are commercially sensitive. In those cases, we share directional results (e.g. 'significant increase in qualified leads') rather than precise figures. Where clients have given us full permission, we publish the complete data."
  },
  {
    question: "Do clients contribute to the case study content?",
    answer: "Always. We draft the narrative and share it with the client for review before publishing. Client quotes and testimonials are always verified and approved. We never publish anything about a client relationship without their explicit sign-off."
  },
  {
    question: "Can I speak with a client reference before committing?",
    answer: "Yes. Once we're in serious conversations about a project, we can connect you with past clients who have agreed to serve as references. We'll match you with someone whose project was similar in scope or industry to yours."
  },
  {
    question: "How long after project completion do you publish a case study?",
    answer: "Typically 60–90 days post-launch, once we have meaningful performance data to report. We don't publish case studies based purely on aesthetics — we wait until there's a real outcome story to tell."
  }
];

function AnimatedCounter({ value, suffix = "" }: { value: number, suffix?: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (inView) {
      const controls = animate(count, value, { duration: 2, ease: "easeOut" });
      return controls.stop;
    }
  }, [count, value, inView]);

  return (
    <motion.span 
      onViewportEnter={() => setInView(true)}
      viewport={{ once: true }}
    >
      <motion.span>{rounded}</motion.span>{suffix}
    </motion.span>
  );
}

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen bg-background text-foreground pt-32">
      <Navbar />

      {/* Hero */}
      <section className="px-6 md:px-12 py-12 md:py-24 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 md:mb-24 text-center max-w-4xl mx-auto"
        >
          <h1 className="font-display text-5xl md:text-8xl font-bold text-white uppercase tracking-tight mb-6">Case Studies</h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-light">
            Every project has a story. Here are ours in full.
          </p>
        </motion.div>
      </section>

      {/* Stats Banner */}
      <section className="border-t border-b border-white/10 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10 border-white/10">
            <div className="py-12 px-6 text-center">
              <div className="font-display text-4xl md:text-6xl font-bold text-primary mb-2">
                $<AnimatedCounter value={2} suffix="B+" />
              </div>
              <div className="text-sm tracking-widest text-muted-foreground uppercase">Revenue Driven</div>
            </div>
            <div className="py-12 px-6 text-center">
              <div className="font-display text-4xl md:text-6xl font-bold text-white mb-2">
                <AnimatedCounter value={40} suffix="+" />
              </div>
              <div className="text-sm tracking-widest text-muted-foreground uppercase">Platforms Launched</div>
            </div>
            <div className="py-12 px-6 text-center">
              <div className="font-display text-4xl md:text-6xl font-bold text-white mb-2">
                <AnimatedCounter value={98} suffix="%" />
              </div>
              <div className="text-sm tracking-widest text-muted-foreground uppercase">Client Retention</div>
            </div>
            <div className="py-12 px-6 text-center">
              <div className="font-display text-4xl md:text-6xl font-bold text-white mb-2">
                <AnimatedCounter value={12} />
              </div>
              <div className="text-sm tracking-widest text-muted-foreground uppercase">Industries Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial List */}
      <section className="py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col border-t border-white/10">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link href={`/work/${project.slug}`} className="group block">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center py-12 border-b border-white/10 hover:bg-white/[0.02] transition-colors px-4 -mx-4 rounded-sm">
                  
                  {/* Number */}
                  <div className="md:col-span-2 hidden md:block">
                    <span className="font-display text-6xl text-white/20 font-bold group-hover:text-primary transition-colors">
                      {(index + 1).toString().padStart(2, '0')}
                    </span>
                  </div>
                  
                  {/* Title & Category */}
                  <div className="md:col-span-6">
                    <div className="flex md:hidden items-center gap-4 mb-4">
                      <span className="font-display text-3xl text-white/20 font-bold group-hover:text-primary transition-colors">
                        {(index + 1).toString().padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="font-display text-4xl md:text-6xl font-bold text-white uppercase tracking-tight mb-2">{project.client}</h3>
                    <p className="text-primary font-medium tracking-widest text-sm uppercase">{project.category}</p>
                  </div>
                  
                  {/* Image & Arrow */}
                  <div className="md:col-span-4 flex items-center justify-between md:justify-end gap-8">
                    <div className="w-48 aspect-video overflow-hidden bg-white/5 rounded">
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-[0.16,1,0.3,1] grayscale-[50%] group-hover:grayscale-0"
                      />
                    </div>
                    <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300 shrink-0">
                      <ArrowUpRight className="w-6 h-6" />
                    </div>
                  </div>

                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process Teaser */}
      <section className="py-32 px-6 md:px-12 bg-black border-y border-white/10">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white uppercase tracking-tight text-center mb-24">How a case study becomes a strategy</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-primary font-display text-4xl font-bold mb-6">01</div>
              <h3 className="font-display text-2xl font-bold text-white mb-4">Audit</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">We dismantle your existing ecosystem to identify the friction points and unearth hidden opportunities.</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="text-primary font-display text-4xl font-bold mb-6">02</div>
              <h3 className="font-display text-2xl font-bold text-white mb-4">Blueprint</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">A rigorous strategic framework is established, aligning every visual and technical decision with business objectives.</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="text-primary font-display text-4xl font-bold mb-6">03</div>
              <h3 className="font-display text-2xl font-bold text-white mb-4">Build</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">Execution without compromise. We engineer scalable platforms that translate our shared vision into reality.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="py-32 px-6 md:px-12 text-center bg-primary text-black">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto flex flex-col items-center"
        >
          <h2 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tight mb-12">Ready to be our next case study?</h2>
          <Link href="/contact" className="px-10 py-5 bg-black text-white font-semibold text-xl hover:bg-white hover:text-black transition-colors duration-300 uppercase tracking-widest inline-flex items-center gap-4 group">
            Start the Conversation
            <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </motion.div>
      </section>

      <FAQ items={caseStudyFAQs} />
      <Footer />
    </main>
  );
}
