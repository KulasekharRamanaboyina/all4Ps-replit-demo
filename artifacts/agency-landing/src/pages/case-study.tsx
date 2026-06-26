import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";

export default function CaseStudyPage() {
  const { slug } = useParams();
  
  const currentIndex = projects.findIndex(p => p.slug === slug);
  const project = projects[currentIndex];
  
  if (!project) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center text-center px-6">
        <h1 className="font-display text-5xl font-bold text-white mb-4">Project Not Found</h1>
        <Link href="/work" className="text-primary hover:text-white transition-colors">Return to Archive</Link>
      </div>
    );
  }

  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <main className="min-h-screen bg-background text-foreground pt-24">
      <Navbar />
      
      {/* Hero */}
      <section className="relative h-[80vh] min-h-[600px] flex items-end px-6 md:px-12 pb-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
        </div>
        
        <div className="relative z-20 max-w-7xl mx-auto w-full">
          <Link href="/work" className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors mb-8 font-medium">
            <ArrowLeft size={16} /> Back to Archive
          </Link>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <p className="text-primary font-medium tracking-widest text-sm uppercase mb-4">{project.category}</p>
              <h1 className="font-display text-5xl md:text-8xl font-bold text-white uppercase tracking-tight">{project.title}</h1>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-24 px-6 md:px-12 border-b border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-sm font-medium tracking-widest text-white/50 uppercase mb-4">Client</h3>
            <p className="text-xl text-white font-medium">{project.client}</p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-sm font-medium tracking-widest text-white/50 uppercase mb-4">Year</h3>
            <p className="text-xl text-white font-medium">{project.year}</p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-sm font-medium tracking-widest text-white/50 uppercase mb-4">Services</h3>
            <ul className="text-xl text-white font-medium space-y-2">
              {project.services.map(service => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Challenge */}
      <section className="py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <h2 className="text-sm font-medium tracking-widest text-primary uppercase mb-4">The Challenge</h2>
            <h3 className="font-display text-4xl md:text-5xl font-bold text-white uppercase tracking-tight">Defying Gravity</h3>
          </div>
          <div className="lg:col-span-8">
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              {project.client} approached us with a fundamental problem: their digital presence no longer reflected the reality of their market position. They had outgrown their visual identity and their technical infrastructure was buckling under the weight of their new scale.
            </p>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We needed to craft a narrative that bridged their legacy with their future, while engineering a robust platform capable of delivering complex interactions without sacrificing performance or accessibility. The stakes were high, and the timeline was tight.
            </p>
          </div>
        </div>
      </section>

      {/* Full Bleed Image */}
      <section className="w-full h-[60vh] md:h-[80vh] overflow-hidden">
        <motion.img 
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src={project.image} 
          alt={`${project.title} detail`} 
          className="w-full h-full object-cover grayscale-[30%]"
        />
      </section>

      {/* Solution */}
      <section className="py-32 px-6 md:px-12 bg-black">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <h2 className="text-sm font-medium tracking-widest text-primary uppercase mb-4">The Approach</h2>
            <h3 className="font-display text-4xl md:text-5xl font-bold text-white uppercase tracking-tight">Radical Simplicity</h3>
          </div>
          <div className="lg:col-span-8">
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              Our solution was rooted in subtraction. We stripped away the superfluous elements that were diluting their core message. By establishing a rigorous design system, we were able to introduce moments of cinematic delight exactly where they would have the most impact.
            </p>
            <p className="text-xl text-muted-foreground leading-relaxed">
              The technical execution mirrored this philosophy. A modern headless architecture provided the flexibility required for rich frontend interactions while ensuring the content management remained intuitive for their internal teams.
            </p>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-24 px-6 md:px-12 border-t border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-sm font-medium tracking-widest text-primary uppercase mb-16 text-center">The Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="font-display text-6xl md:text-8xl font-bold text-white mb-4">+340%</div>
              <div className="text-lg text-muted-foreground uppercase tracking-wider">Engagement Rate</div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <div className="font-display text-6xl md:text-8xl font-bold text-white mb-4">2.1M</div>
              <div className="text-lg text-muted-foreground uppercase tracking-wider">Users Reached</div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <div className="font-display text-6xl md:text-8xl font-bold text-white mb-4">120ms</div>
              <div className="text-lg text-muted-foreground uppercase tracking-wider">Average Load Time</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Next Project Teaser */}
      <section className="py-32 px-6 md:px-12 bg-black hover:bg-white/[0.02] transition-colors cursor-pointer group">
        <Link href={`/work/${nextProject.slug}`} className="block max-w-7xl mx-auto text-center">
          <p className="text-sm font-medium tracking-widest text-primary uppercase mb-8">Next Project</p>
          <div className="flex flex-col items-center justify-center gap-8">
            <h2 className="font-display text-6xl md:text-9xl font-bold text-white uppercase tracking-tight">{nextProject.title}</h2>
            <div className="p-6 rounded-full bg-white/5 border border-white/10 group-hover:bg-primary group-hover:border-primary transition-all duration-300">
              <ArrowRight className="w-8 h-8 text-white group-hover:translate-x-2 transition-transform duration-300" />
            </div>
          </div>
        </Link>
      </section>

      <Footer />
    </main>
  );
}
