export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  image: string;
  year: string;
  services: string[];
  client: string;
}

export const projects: Project[] = [
  {
    id: "1",
    slug: "aura-automotive",
    title: "Aura Automotive",
    category: "Digital Experience",
    image: "/portfolio-1.png",
    year: "2024",
    services: ["UX/UI Design", "Frontend Engineering", "3D WebGL", "Brand Strategy"],
    client: "Aura Motors Inc.",
  },
  {
    id: "2",
    slug: "nova-architecture",
    title: "Nova Architecture",
    category: "Brand Identity",
    image: "/portfolio-2.png",
    year: "2023",
    services: ["Visual Identity", "Typography", "Art Direction", "Web Design"],
    client: "Nova Partners",
  },
  {
    id: "3",
    slug: "vanguard-financial",
    title: "Vanguard Financial",
    category: "Web Platform",
    image: "/portfolio-3.png",
    year: "2024",
    services: ["Platform Design", "Design System", "Full-Stack Development", "UX Research"],
    client: "Vanguard Group",
  },
  {
    id: "4",
    slug: "equinox-web3",
    title: "Equinox Web3",
    category: "Motion & Engineering",
    image: "/portfolio-4.png",
    year: "2023",
    services: ["Motion Design", "Smart Contracts", "Creative Development", "Interactive 3D"],
    client: "Equinox Labs",
  },
  {
    id: "5",
    slug: "flux-finance",
    title: "Flux Finance",
    category: "Digital Experience",
    image: "/portfolio-2.png",
    year: "2024",
    services: ["App Design", "Interaction Design", "Prototyping", "Brand Refresh"],
    client: "Flux Capital",
  },
  {
    id: "6",
    slug: "onyx-collective",
    title: "Onyx Collective",
    category: "Brand Identity",
    image: "/portfolio-3.png",
    year: "2023",
    services: ["Brand Strategy", "Logomark", "Packaging", "Digital Presence"],
    client: "Onyx Group",
  },
  {
    id: "7",
    slug: "pinnacle-health",
    title: "Pinnacle Health",
    category: "Web Platform",
    image: "/portfolio-1.png",
    year: "2024",
    services: ["Portal Development", "Accessibility", "System Architecture", "UI Design"],
    client: "Pinnacle Care",
  },
  {
    id: "8",
    slug: "helios-media",
    title: "Helios Media",
    category: "Motion & Engineering",
    image: "/portfolio-4.png",
    year: "2023",
    services: ["Video Production", "WebGL Interactions", "Creative Direction", "Performance Optimization"],
    client: "Helios Entertainment",
  }
];
