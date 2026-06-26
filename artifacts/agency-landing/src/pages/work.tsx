import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";
import { FAQ } from "@/components/sections/FAQ";

const workFAQs = [
  {
    question: "Are all the projects shown under NDA?",
    answer: "Some client relationships require confidentiality, so not every project we've completed appears here. What you see in our archive represents work where we have explicit permission to share. If you're curious about experience in a specific industry we haven't listed, ask us directly — we may have relevant work we can discuss privately."
  },
  {
    question: "Can you share results and metrics for these projects?",
    answer: "Yes, and we encourage it. Every project in our archive comes with measurable outcomes. The full detail — including engagement lifts, conversion improvements, and revenue impact — is available on the individual case study pages. We believe work should be judged by what it achieves, not just how it looks."
  },
  {
    question: "Do you only work on large-scale projects?",
    answer: "Our portfolio skews toward complex, multi-discipline engagements, but we occasionally take on tightly scoped work when the creative challenge is genuinely interesting. If you have a focused need — a specific redesign, a component system, a campaign — reach out and we'll be honest about whether it's a good fit."
  },
  {
    question: "How do you select which projects to take on?",
    answer: "We look for alignment in two places: the ambition of the work itself and the quality of the client relationship. We turn down projects where we can't add meaningful value, or where the brief demands safe, committee-driven output. The best work happens when clients trust us to make strong decisions."
  }
];

const categories = ["All", "Brand Identity", "Digital Experience", "Web Platform", "Motion & Engineering"];

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <main className="min-h-screen bg-background text-foreground pt-32">
      <Navbar />
      
      <section className="px-6 md:px-12 py-12 md:py-24 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 md:mb-24"
        >
          <h1 className="font-display text-5xl md:text-8xl font-bold text-white uppercase tracking-tight mb-6">Archive</h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl font-light">
            A curated selection of our finest work, showcasing the intersection of deliberate design and robust engineering.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="flex flex-wrap gap-4 mb-16"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === category 
                  ? "bg-white text-black" 
                  : "bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="group"
              >
                <Link href={`/work/${project.slug}`} className="block">
                  <div className="relative aspect-[4/3] overflow-hidden bg-white/5 mb-6">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-[0.16,1,0.3,1]"
                    />
                  </div>
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-display text-2xl font-bold text-white mb-2">{project.title}</h4>
                      <p className="text-muted-foreground">{project.category} — {project.year}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length > 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-24 flex justify-center"
          >
            <button className="px-8 py-4 border border-white/20 text-white font-medium hover:bg-white hover:text-black transition-all duration-300">
              Load More Projects
            </button>
          </motion.div>
        )}
      </section>

      <FAQ items={workFAQs} />
      <Footer />
    </main>
  );
}
