import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-end pb-24 pt-32 px-6 md:px-12 overflow-hidden">
      {/* Background subtle noise/gradient could go here */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-7xl"
      >
        <motion.div variants={itemVariants} className="flex items-center gap-4 mb-8">
          <div className="h-px w-12 bg-primary" />
          <p className="text-primary font-medium tracking-widest text-sm uppercase">Premier Digital Agency</p>
        </motion.div>

        <motion.h1 
          variants={itemVariants}
          className="font-display text-5xl md:text-8xl lg:text-[10rem] font-bold leading-[0.85] tracking-tight uppercase text-white mb-8"
        >
          We Shape <br />
          <span className="text-muted-foreground">Digital</span> Realities.
        </motion.h1>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mt-12 md:mt-24">
          <motion.p variants={itemVariants} className="text-lg md:text-xl text-muted-foreground max-w-md font-light leading-relaxed">
            Meridian is a design and engineering studio building cinematic experiences for the world's most ambitious companies.
          </motion.p>

          <motion.button 
            variants={itemVariants}
            onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}
            className="group flex items-center gap-4 text-white text-lg font-medium"
          >
            <span>Explore Archive</span>
            <div className="p-4 rounded-full bg-white/5 border border-white/10 group-hover:bg-primary group-hover:border-primary transition-all duration-300">
              <ArrowDownRight className="w-5 h-5 group-hover:rotate-[-45deg] transition-transform duration-300" />
            </div>
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
