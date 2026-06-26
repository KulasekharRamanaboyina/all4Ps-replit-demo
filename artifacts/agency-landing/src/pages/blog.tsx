import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { blogPosts } from "@/data/blog-posts";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";
import { FAQ } from "@/components/sections/FAQ";

const blogFAQs = [
  {
    question: "How often do you publish new articles?",
    answer: "We aim for two to three substantive pieces per month. We don't publish on a rigid editorial calendar — every post goes out when it's genuinely ready. You'll find that our articles are longer and more considered than typical agency blog content, because we only write when we have something worth saying."
  },
  {
    question: "Who writes the content on this blog?",
    answer: "Every article is written by an active member of the Meridian team — the same strategists, designers, and engineers working on client projects. We don't use ghostwriters or content agencies. The perspective you read is the perspective that shapes our work."
  },
  {
    question: "Can I republish or reference your articles?",
    answer: "Yes, with attribution. You're welcome to quote and link to our content freely. For full republication, please reach out first — we typically grant permission, but we want to know where our work is appearing."
  },
  {
    question: "Do you accept guest contributions?",
    answer: "Rarely, and only from practitioners with something genuinely new to add. We don't accept sponsored posts or link-building submissions. If you have a perspective that would resonate with our audience and isn't available elsewhere, send us a pitch and we'll take a look."
  }
];

export default function BlogPage() {
  const featuredPost = blogPosts.find(p => p.featured) || blogPosts[0];
  const recentPosts = blogPosts.filter(p => p.id !== featuredPost.id);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <main className="min-h-screen bg-background text-foreground pt-32">
      <Navbar />

      {/* Hero */}
      <section className="px-6 md:px-12 py-12 md:py-24 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 md:mb-24"
        >
          <h1 className="font-display text-5xl md:text-8xl font-bold text-white uppercase tracking-tight mb-6">Blog</h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl font-light">
            Thinking from inside the studio.
          </p>
        </motion.div>

        {/* Featured Post */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link href={`/blog/${featuredPost.slug}`} className="block group">
            <motion.div 
              whileHover={{ y: -4 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center border border-white/10 rounded-lg p-6 md:p-8 bg-white/[0.01] hover:bg-white/[0.02] transition-colors"
            >
              <div className="relative aspect-video overflow-hidden rounded-md bg-white/5">
                <img 
                  src={featuredPost.image} 
                  alt={featuredPost.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-[0.16,1,0.3,1]"
                />
              </div>
              <div>
                <p className="text-sm font-medium tracking-widest text-primary uppercase mb-4">{featuredPost.category}</p>
                <h2 className="font-display text-3xl md:text-5xl font-bold text-white tracking-tight mb-4">{featuredPost.title}</h2>
                <p className="text-lg text-muted-foreground mb-8 line-clamp-3">{featuredPost.excerpt}</p>
                
                <div className="flex items-center justify-between mt-auto">
                  <div className="flex flex-col">
                    <span className="text-white font-medium">{featuredPost.author}</span>
                    <span className="text-sm text-muted-foreground">{featuredPost.authorRole}</span>
                  </div>
                  <div className="flex flex-col items-end text-sm text-muted-foreground">
                    <span>{featuredPost.date}</span>
                    <span>{featuredPost.readTime}</span>
                  </div>
                </div>
                
                <div className="mt-8 flex items-center gap-2 text-primary font-medium group-hover:text-white transition-colors">
                  Read Article <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          </Link>
        </motion.div>

        {/* Recent Posts Grid */}
        <div className="mt-24 md:mt-32">
          <h3 className="font-display text-2xl md:text-3xl font-bold text-white uppercase tracking-tight mb-12">Recent Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {recentPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
                className="group h-full"
              >
                <Link href={`/blog/${post.slug}`} className="flex flex-col h-full border border-white/5 hover:border-white/20 p-4 rounded-lg transition-colors bg-white/[0.01]">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-white/5 mb-6">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-[0.16,1,0.3,1]"
                    />
                  </div>
                  <p className="text-xs font-medium tracking-widest text-primary uppercase mb-3">{post.category}</p>
                  <h4 className="font-display text-xl font-bold text-white mb-3 leading-tight">{post.title}</h4>
                  <p className="text-muted-foreground text-sm mb-6 line-clamp-2">{post.excerpt}</p>
                  
                  <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/5">
                    <div className="text-sm">
                      <span className="text-white/80 block">{post.author}</span>
                      <span className="text-muted-foreground text-xs">{post.date}</span>
                    </div>
                    <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-24 px-6 md:px-12 border-t border-b border-white/10 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white uppercase tracking-tight mb-4">Stay in the Loop</h2>
            <p className="text-lg text-muted-foreground">Insights, case studies, and studio news delivered monthly.</p>
          </div>
          <div>
            {subscribed ? (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }}
                className="bg-primary/20 border border-primary text-primary px-6 py-4 rounded"
              >
                Thank you for subscribing. We'll be in touch soon.
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4">
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email" 
                  required
                  className="flex-1 bg-transparent border border-white/20 px-6 py-4 text-white focus:outline-none focus:border-primary transition-colors"
                />
                <button 
                  type="submit"
                  className="bg-white text-black font-semibold px-8 py-4 hover:bg-primary hover:text-white transition-colors uppercase tracking-widest text-sm"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <FAQ items={blogFAQs} />
      <Footer />
    </main>
  );
}
