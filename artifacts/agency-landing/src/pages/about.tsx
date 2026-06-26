import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";
import { FAQ } from "@/components/sections/FAQ";

const aboutFAQs = [
  {
    question: "How large is the Meridian team?",
    answer: "We operate as a focused studio of 12 — strategists, designers, engineers, and motion artists. We deliberately stay small. It means every senior person is hands-on with your project, not delegating to juniors. We scale specific projects with a trusted network of specialist collaborators when the scope requires it."
  },
  {
    question: "Are you fully remote, or do you have offices?",
    answer: "We have studios in New York and London, with a distributed team across North America and Europe. Most client work happens asynchronously, but we travel for kickoff workshops and key milestone reviews when it adds value. We don't believe proximity is a prerequisite for great collaboration."
  },
  {
    question: "What is your studio philosophy in practice?",
    answer: "We believe that the best creative work emerges from a willingness to make decisive, exclusive choices. We reject the idea that design should please everyone. Our process is built around understanding a client's core truth — what makes them genuinely different — and then building everything around that with craft and conviction."
  },
  {
    question: "Do you hire externally or take on interns?",
    answer: "We hire rarely and deliberately. When we do, we look for people with strong points of view and a track record of making things — not just making decks about things. We occasionally take on final-year placement students in design and engineering. Follow us on LinkedIn to see when openings arise."
  }
];

export default function AboutPage() {
  const team = [
    { name: "Jordan Kae", role: "Creative Director", quote: "Aesthetics must serve purpose." },
    { name: "Mia Solano", role: "Head of Engineering", quote: "Code is architecture in motion." },
    { name: "Theo Park", role: "Brand Strategist", quote: "Narrative defines perception." },
    { name: "Luna Reeves", role: "Motion Director", quote: "Stillness is just slow movement." }
  ];

  const clients = "Aura Automotive · Nova Architecture · Vanguard Financial · Equinox Web3 · Flux Finance · Onyx Collective · Pinnacle Health · Helios Media · ";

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
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px w-12 bg-primary" />
            <p className="text-primary font-medium tracking-widest text-sm uppercase">Established 2018</p>
          </div>
          <h1 className="font-display text-5xl md:text-8xl font-bold text-white uppercase tracking-tight mb-8">We Are Meridian</h1>
          <p className="text-xl md:text-3xl text-muted-foreground max-w-3xl font-light leading-snug">
            A collective of designers, engineers, and strategists obsessed with the craft of digital creation.
          </p>
        </motion.div>
      </section>

      {/* Mission */}
      <section className="py-24 md:py-32 px-6 md:px-12 border-t border-white/10 bg-black">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-white uppercase tracking-tight leading-tight"
          >
            "We reject the ordinary. We build digital spaces that demand attention, provoke emotion, and drive undeniable value."
          </motion.h2>
        </div>
      </section>

      {/* Values */}
      <section className="py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { num: "01", title: "Uncompromising Craft", desc: "We sweat the details. From the easing curve of an animation to the semantic structure of our markup, quality is non-negotiable." },
            { num: "02", title: "Strategic Intent", desc: "Design without strategy is just decoration. Every decision we make is rooted in business objectives and user psychology." },
            { num: "03", title: "Radical Candor", desc: "We don't act as order-takers. We act as partners, which means we will push back when necessary to achieve the best outcome." }
          ].map((value, i) => (
            <motion.div 
              key={value.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="text-primary font-display text-4xl font-bold mb-6">{value.num}</div>
              <h3 className="font-display text-2xl font-bold text-white mb-4">{value.title}</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="py-32 px-6 md:px-12 border-t border-white/10 bg-black">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-24"
          >
            <h2 className="text-sm font-medium tracking-widest text-primary uppercase mb-4">Leadership</h2>
            <h3 className="font-display text-4xl md:text-6xl font-bold text-white uppercase tracking-tight">The Core Team</h3>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <motion.div 
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[3/4] bg-white/5 mb-6 flex items-center justify-center overflow-hidden relative">
                  <div className="font-display text-6xl text-white/10 font-bold group-hover:scale-110 transition-transform duration-500">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-500" />
                </div>
                <h4 className="font-display text-2xl font-bold text-white">{member.name}</h4>
                <p className="text-primary mb-4">{member.role}</p>
                <p className="text-sm text-muted-foreground italic">"{member.quote}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients Marquee */}
      <section className="py-24 border-t border-b border-white/10 overflow-hidden bg-background">
        <div className="flex whitespace-nowrap">
          <div className="animate-marquee flex items-center">
            <span className="font-display text-6xl md:text-8xl font-bold text-white/20 uppercase tracking-widest whitespace-nowrap">
              {clients}
            </span>
            <span className="font-display text-6xl md:text-8xl font-bold text-white/20 uppercase tracking-widest whitespace-nowrap">
              {clients}
            </span>
          </div>
        </div>
      </section>

      <FAQ items={aboutFAQs} />
      <Footer />
    </main>
  );
}
