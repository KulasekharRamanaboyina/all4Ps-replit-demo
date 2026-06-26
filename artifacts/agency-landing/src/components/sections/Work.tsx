import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Aura Automotive",
    category: "Digital Experience",
    image: "/portfolio-1.png",
  },
  {
    id: 2,
    title: "Nova Architecture",
    category: "Brand Identity",
    image: "/portfolio-2.png",
  },
  {
    id: 3,
    title: "Vanguard Financial",
    category: "Web Platform",
    image: "/portfolio-3.png",
  },
  {
    id: 4,
    title: "Equinox Web3",
    category: "Motion & Engineering",
    image: "/portfolio-4.png",
  },
];

export function Work() {
  return (
    <section id="work" className="py-32 px-6 md:px-12 bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16"
        >
          <div>
            <h2 className="text-sm font-medium tracking-widest text-primary uppercase mb-4">Selected Archive</h2>
            <h3 className="font-display text-4xl md:text-6xl font-bold text-white uppercase tracking-tight">Recent Work</h3>
          </div>
          <button className="text-white hover:text-primary transition-colors flex items-center gap-2 font-medium">
            View All Projects <ArrowUpRight className="w-5 h-5" />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/3] md:aspect-[3/4] lg:aspect-[4/3] overflow-hidden bg-white/5 mb-6">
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
                  <p className="text-muted-foreground">{project.category}</p>
                </div>
                <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
