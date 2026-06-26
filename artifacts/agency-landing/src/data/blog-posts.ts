export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  image: string;
  featured: boolean;
  body: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "why-most-brand-redesigns-fail",
    title: "Why Most Brand Redesigns Fail Before They Start",
    excerpt: "A deep dive into the psychological friction and strategic misalignments that doom rebrands long before the first pixel is pushed.",
    category: "Design Thinking",
    author: "Jordan Kae",
    authorRole: "Creative Director",
    date: "March 12, 2025",
    readTime: "8 min read",
    image: "/portfolio-1.png",
    featured: true,
    body: "The allure of a rebrand is undeniable. It promises a clean slate, a renewed connection with the market, and a visual articulation of internal evolution. Yet, a staggering number of these initiatives fracture before they even launch, bogged down by consensus-seeking rather than conviction.\n\nAt the core of this failure is a fundamental misunderstanding: rebranding is treated as an aesthetic exercise rather than a strategic imperative. When stakeholders mistake a logo change for a shift in market positioning, the resulting identity is fundamentally hollow. True redesign requires uncomfortable conversations about what a company actually is, not just what it wishes to look like.\n\nWe approach rebranding through a process of excavation. Before we design, we dig. We look for the foundational truths of an organization—the unarticulated values and the hidden operational realities. By aligning the visual output with these authentic core tenets, we build brands that don't just look modern, but function truthfully in their environment.\n\nUltimately, a successful rebrand requires leadership willing to make decisive, exclusionary choices. A brand that tries to appeal to everyone ends up meaning nothing to anyone. The bravest thing an organization can do during a redesign is to consciously decide who they are not."
  },
  {
    id: "2",
    slug: "engineering-decisions-product-launch",
    title: "The Engineering Decisions That Make or Break a Product Launch",
    excerpt: "Architectural choices made in the first sprint dictate the ceiling of your product's success. Here is how to build for scale without sacrificing speed.",
    category: "Engineering",
    author: "Mia Solano",
    authorRole: "Head of Engineering",
    date: "February 28, 2025",
    readTime: "6 min read",
    image: "/portfolio-2.png",
    featured: false,
    body: "In the rush to market, engineering decisions are often framed as a tradeoff between speed and quality. This is a false dichotomy that inevitably leads to technical debt crushing a product just as it begins to find traction. The real challenge is making the right foundational choices that enable both rapid iteration and sustainable scaling.\n\nOne of the most critical early decisions is state management. We've seen countless applications architected with robust component libraries but fragile, tangled global state. By investing heavily in understanding the data flow before laying down the UI, we avoid the cascading re-renders and impossible-to-debug state bugs that plague rushed launches.\n\nFurthermore, prioritizing a robust API contract from day one ensures the frontend and backend can iterate independently. A well-defined schema isn't just documentation; it's the structural steel of the application. It allows our teams to move fast without breaking each other's work, ultimately delivering a launch that is as stable as it is spectacular."
  },
  {
    id: "3",
    slug: "designing-for-ambiguity",
    title: "Designing for Ambiguity: How We Work Without a Brief",
    excerpt: "Innovation rarely comes neatly packaged in a PDF. Discover how we navigate the chaos of undefined problems to deliver concrete, market-defining solutions.",
    category: "Design Thinking",
    author: "Jordan Kae",
    authorRole: "Creative Director",
    date: "February 15, 2025",
    readTime: "5 min read",
    image: "/portfolio-3.png",
    featured: false,
    body: "The most transformative projects often start not with a detailed brief, but with a vague sense of unease or a massive, undefined opportunity. Clients approach us knowing they need a profound change, but they lack the vocabulary to articulate exactly what that change should be. This ambiguity is not a obstacle; it is the raw material of innovation.\n\nDesigning in this space requires a shift from execution to exploration. Instead of seeking immediate answers, we focus on asking the right questions. We prototype not to test solutions, but to test the problem space itself. Rapid, disposable artifacts become our primary tool for generating the alignment and clarity that traditional briefs fail to provide.\n\nBy embracing the unknown and trusting the process of discovery, we move beyond incremental improvements to uncover entirely new product paradigms. We don't just fill orders; we help our partners figure out what needs to be built in the first place."
  },
  {
    id: "4",
    slug: "hidden-cost-playing-safe",
    title: "The Hidden Cost of Playing It Safe with Your Brand",
    excerpt: "In a saturated market, neutrality is invisibility. Why taking a strong, polarizing stance is the most secure long-term strategy for brand survival.",
    category: "Brand Strategy",
    author: "Theo Park",
    authorRole: "Brand Strategist",
    date: "January 22, 2025",
    readTime: "7 min read",
    image: "/portfolio-4.png",
    featured: false,
    body: "There is a pervasive myth in corporate branding that broad appeal equates to market security. Driven by fear of alienating potential customers, brands sand down their rough edges, adopt generic visual languages, and speak in platitudes. The irony is that this relentless pursuit of safety is the riskiest strategy of all.\n\nWhen a brand is fundamentally indistinguishable from its competitors, it enters a race to the bottom based on price and convenience. Neutrality guarantees that no one will passionately advocate for you. To generate loyalty, a brand must be willing to be disliked by some in order to be deeply loved by others.\n\nWe challenge our partners to define their absolute limits and articulate their strongest beliefs. A brand identity should function as a filter, attracting the right audience while explicitly repelling the wrong one. In today's landscape, a polarizing brand is a powerful brand; a safe brand is simply forgotten."
  },
  {
    id: "5",
    slug: "motion-design-architecture",
    title: "Motion Design Isn't Decoration — It's Architecture",
    excerpt: "Movement in digital interfaces is often treated as an afterthought. We argue it's fundamental to spatial comprehension and user psychology.",
    category: "Design Thinking",
    author: "Luna Reeves",
    authorRole: "Motion Director",
    date: "January 10, 2025",
    readTime: "5 min read",
    image: "/portfolio-1.png",
    featured: false,
    body: "For too long, motion design has been relegated to the final stages of the product lifecycle—a quick coat of polish applied after the 'real' design work is done. This fundamental misunderstanding cripples the user experience. Motion is not a decorative flourish; it is the cognitive glue that holds digital interfaces together.\n\nWithout motion, state changes are abrupt and jarring, forcing the user's brain to constantly re-orient itself. Purposeful animation provides critical context: where did this element come from? Where is it going? How does it relate to the rest of the system? Easing curves and transition times are the physical laws of our digital worlds.\n\nWhen we integrate motion from the wireframing stage, we build interfaces that feel intuitive and inevitable. Good motion design goes unnoticed because it perfectly mimics the user's mental model of how the digital space should behave. It is spatial architecture, rendered in time."
  },
  {
    id: "6",
    slug: "building-design-systems",
    title: "Building Design Systems That Actually Get Used",
    excerpt: "A design system is only as valuable as its adoption rate. Learn how to architect component libraries that engineers love and designers respect.",
    category: "Engineering",
    author: "Mia Solano",
    authorRole: "Head of Engineering",
    date: "December 05, 2024",
    readTime: "6 min read",
    image: "/portfolio-2.png",
    featured: false,
    body: "The graveyard of digital products is littered with abandoned design systems. Companies invest massive resources into creating pixel-perfect Figma files and beautifully documented Storybooks, only to find their engineering teams ignoring them in favor of one-off, hardcoded solutions. The problem isn't the design; the problem is the developer experience.\n\nA successful design system must be treated as a product in itself, with engineers as its primary users. If a component is harder to import and configure than it is to build from scratch, it will never be adopted. We prioritize flexibility and composability, ensuring our systems provide sensible defaults while allowing for necessary overrides.\n\nFurthermore, the system must bridge the gap between design tokens and implementation seamlessly. When the code reflects the design logic 1:1, maintenance becomes trivial and updates propagate flawlessly. A design system doesn't succeed because it's pretty; it succeeds because it's genuinely useful."
  }
];
