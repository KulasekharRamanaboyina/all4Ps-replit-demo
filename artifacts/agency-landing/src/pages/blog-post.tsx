import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { blogPosts } from "@/data/blog-posts";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";

export default function BlogPostPage() {
  const { slug } = useParams();
  
  const post = blogPosts.find(p => p.slug === slug);
  
  if (!post) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center text-center px-6">
        <h1 className="font-display text-5xl font-bold text-white mb-4">Post Not Found</h1>
        <Link href="/blog" className="text-primary hover:text-white transition-colors">Return to Journal</Link>
      </div>
    );
  }

  const paragraphs = post.body.split('\n\n');
  const pullQuote = paragraphs.length > 1 ? paragraphs[1].split('.')[0] + '.' : '';

  const relatedPosts = blogPosts.filter(p => p.id !== post.id).slice(0, 2);

  return (
    <main className="min-h-screen bg-background text-foreground pt-32">
      <Navbar />
      
      {/* Hero Header */}
      <section className="px-6 md:px-12 pt-12 pb-16 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link href="/blog" className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors mb-12 font-medium">
            <ArrowLeft size={16} /> Back to Journal
          </Link>
          
          <p className="text-sm font-medium tracking-widest text-primary uppercase mb-6">{post.category}</p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight mb-8 leading-[1.1]">{post.title}</h1>
          
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-muted-foreground border-t border-white/10 pt-8 mt-12">
            <div>
              <p className="text-white font-medium">{post.author}</p>
              <p className="text-sm">{post.authorRole}</p>
            </div>
            <div className="w-px h-8 bg-white/10 hidden sm:block" />
            <div>
              <p className="text-white font-medium">{post.date}</p>
              <p className="text-sm">{post.readTime}</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Hero Image */}
      <section className="w-full h-[50vh] md:h-[70vh] overflow-hidden mb-24">
        <motion.img 
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src={post.image} 
          alt={post.title} 
          className="w-full h-full object-cover"
        />
      </section>

      {/* Article Body */}
      <section className="px-6 md:px-12 pb-24">
        <div className="max-w-3xl mx-auto">
          {paragraphs.map((p, i) => (
            <div key={i}>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-xl text-muted-foreground leading-relaxed mb-8"
              >
                {p}
              </motion.p>
              
              {i === 1 && pullQuote && (
                <motion.blockquote 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="text-3xl md:text-4xl font-display font-bold text-white border-l-4 border-primary pl-8 my-16 leading-tight"
                >
                  "{pullQuote}"
                </motion.blockquote>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Author Bio */}
      <section className="px-6 md:px-12 pb-32">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto border border-white/10 p-8 flex items-center gap-8 bg-white/[0.02]"
        >
          <div className="w-20 h-20 shrink-0 bg-white/5 flex items-center justify-center rounded-full overflow-hidden">
            <span className="font-display text-2xl text-white font-bold">
              {post.author.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <div>
            <h4 className="font-display text-2xl font-bold text-white mb-1">{post.author}</h4>
            <p className="text-primary text-sm tracking-widest uppercase mb-3">{post.authorRole}</p>
            <p className="text-muted-foreground">Expert in {post.category.toLowerCase()}, leading the creative charge and shaping strategic narratives.</p>
          </div>
        </motion.div>
      </section>

      {/* Continue Reading */}
      <section className="py-24 px-6 md:px-12 border-t border-white/10 bg-black">
        <div className="max-w-7xl mx-auto">
          <h3 className="font-display text-3xl font-bold text-white uppercase tracking-tight mb-12">Continue Reading</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedPosts.map((related) => (
              <Link key={related.id} href={`/blog/${related.slug}`} className="block group">
                <div className="flex items-center gap-6 p-4 border border-white/5 hover:border-white/20 transition-colors bg-white/[0.01]">
                  <div className="w-32 h-24 shrink-0 overflow-hidden bg-white/5">
                    <img 
                      src={related.image} 
                      alt={related.title} 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-medium tracking-widest text-primary uppercase mb-2">{related.date}</p>
                    <h4 className="font-display text-xl font-bold text-white line-clamp-2">{related.title}</h4>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
