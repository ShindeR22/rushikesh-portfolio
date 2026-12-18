export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  liveUrl?: string;
  technologies: string[];
  featured: boolean;
  status: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "ShutterCloud",
    category: "Photography SaaS Platform",
    description:
      "Contributed to cloud photography products for photographers and their clients, including photo delivery, storage, galleries, album selection and business workflows.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "AWS S3",
      "TanStack Query",
      "Jotai",
    ],
    featured: true,
    status: "Professional Experience",
  },
  {
    id: 2,
    title: "HousingMantra",
    category: "Real Estate Platform",
    description:
      "Built a real estate listings website and admin panel with property management, location, amenities, images, maps and role-based access control.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "MongoDB",
      "Auth.js",
      "Tailwind CSS",
    ],
    featured: true,
    status: "Freelance Project",
  },
  {
    id: 3,
    title: "Magic Vision Photography",
    category: "Photography Business Website",
    description:
      "Developed a responsive photography studio website showcasing maternity, kids and other photography services.",
    liveUrl: "https://landing-page-smoky-nine-52.vercel.app/",
    technologies: ["Next.js", "React", "Tailwind CSS", "SEO"],
    featured: true,
    status: "Freelance Project",
  },
  {
    id: 4,
    title: "PCPA Website",
    category: "Association Management Platform",
    description:
      "Built a public website and admin panel for managing photographer association members and memberships.",
    liveUrl: "https://photography-association-ivory.vercel.app/",
    technologies: ["TypeScript", "MongoDB", "React", "Web Development"],
    featured: true,
    status: "Freelance Project",
  },
];
