import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";
import { FAQ } from "@/components/sections/FAQ";

const contactFAQs = [
  {
    question: "How quickly will you respond to an inquiry?",
    answer: "Within 24 hours on business days — always. If you submit a project inquiry via our form, you'll hear from a senior team member directly. We don't use auto-responders or BDR sequences. You'll talk to the people who will actually work on your project."
  },
  {
    question: "Is there a minimum project budget?",
    answer: "Our engagements typically start at $25,000. Below that threshold, we're not able to do the work justice. If your budget is smaller, we're happy to point you toward resources and tools that might be a better fit for your current stage."
  },
  {
    question: "Do you offer a free initial consultation?",
    answer: "Yes. Our first conversation is always complimentary and comes with no obligation. We use that time to understand your goals and give you a candid view of what's possible. If there's a fit, we'll outline a proposed scope. If not, we'll tell you honestly."
  },
  {
    question: "Can we meet in person before committing?",
    answer: "Absolutely. If you're in New York or London, we're happy to meet at our studio. For clients elsewhere, we typically conduct discovery meetings over video. We find that 60 minutes of focused conversation reveals more than weeks of email exchange."
  },
  {
    question: "What information should I have ready before reaching out?",
    answer: "The more context the better, but don't let preparation become a barrier. At minimum, it helps to know roughly what you're trying to achieve, your approximate timeline, and your budget range. Everything else we can explore together in the first conversation."
  }
];

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  company: z.string().optional(),
  email: z.string().email("Please enter a valid email"),
  budget: z.string().min(1, "Please select a budget range"),
  message: z.string().min(20, "Please provide more details about your project (min 20 characters)")
});

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      budget: "",
      message: ""
    }
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    setIsSubmitted(true);
  }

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
          <h1 className="font-display text-5xl md:text-8xl lg:text-[8rem] font-bold text-white uppercase tracking-tight leading-[0.9] mb-8">
            Let's Build <br />
            <span className="text-primary">Something</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl font-light">
            We partner with ambitious brands to create digital experiences that drive real impact.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-4"
          >
            <div className="flex flex-col gap-12">
              <div>
                <h3 className="text-sm font-medium tracking-widest text-primary uppercase mb-4">Direct Inquiry</h3>
                <a href="mailto:hello@meridian.studio" className="text-2xl text-white hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-1">
                  hello@meridian.studio
                </a>
              </div>

              <div>
                <h3 className="text-sm font-medium tracking-widest text-primary uppercase mb-4">Follow Us</h3>
                <div className="flex flex-col gap-3">
                  <a href="#" className="text-lg text-muted-foreground hover:text-white transition-colors">Instagram</a>
                  <a href="#" className="text-lg text-muted-foreground hover:text-white transition-colors">Twitter (X)</a>
                  <a href="#" className="text-lg text-muted-foreground hover:text-white transition-colors">LinkedIn</a>
                  <a href="#" className="text-lg text-muted-foreground hover:text-white transition-colors">Behance</a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-8 bg-card border border-white/10 p-8 md:p-12"
          >
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-24">
                <div className="w-16 h-16 bg-primary/20 text-primary flex items-center justify-center rounded-full mb-6">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <h3 className="font-display text-3xl font-bold text-white mb-4">Inquiry Received</h3>
                <p className="text-muted-foreground text-lg max-w-md mx-auto">
                  Thank you for reaching out. We'll review your details and get back to you within 24 hours.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="mt-8 text-primary hover:text-white transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/70 uppercase tracking-widest text-xs">Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" className="bg-transparent border-0 border-b border-white/20 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary text-white" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="company"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/70 uppercase tracking-widest text-xs">Company</FormLabel>
                          <FormControl>
                            <Input placeholder="Acme Corp" className="bg-transparent border-0 border-b border-white/20 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary text-white" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/70 uppercase tracking-widest text-xs">Email</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="john@example.com" className="bg-transparent border-0 border-b border-white/20 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary text-white" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="budget"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/70 uppercase tracking-widest text-xs">Project Budget</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-transparent border-0 border-b border-white/20 rounded-none px-0 focus:ring-0 focus:border-primary text-white">
                                <SelectValue placeholder="Select a range" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="bg-card border-white/10 text-white">
                              <SelectItem value="under-25k">Under $25k</SelectItem>
                              <SelectItem value="25k-75k">$25k – $75k</SelectItem>
                              <SelectItem value="75k-200k">$75k – $200k</SelectItem>
                              <SelectItem value="200k-plus">$200k+</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/70 uppercase tracking-widest text-xs">Project Details</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell us about your goals, timeline, and what you're looking to achieve..." 
                            className="bg-transparent border-0 border-b border-white/20 rounded-none px-0 focus-visible:ring-0 focus-visible:border-primary text-white min-h-[150px] resize-none" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <button type="submit" className="w-full md:w-auto px-8 py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-colors duration-300">
                    Send Message
                  </button>
                </form>
              </Form>
            )}
          </motion.div>
        </div>
      </section>

      {/* Offices Divider */}
      <section className="px-6 md:px-12 py-12 max-w-7xl mx-auto border-t border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-sm font-medium tracking-widest text-primary uppercase mb-4">New York</h3>
            <p className="text-muted-foreground">100 Broadway<br/>New York, NY 10005<br/>United States</p>
          </div>
          <div>
            <h3 className="text-sm font-medium tracking-widest text-primary uppercase mb-4">London</h3>
            <p className="text-muted-foreground">Shoreditch High St<br/>London E1 6PQ<br/>United Kingdom</p>
          </div>
        </div>
      </section>

      <FAQ items={contactFAQs} />
      <Footer />
    </main>
  );
}
