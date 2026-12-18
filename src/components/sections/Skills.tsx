import { Code2, Database, Gauge, Cloud, ShieldCheck } from "lucide-react";

const skillGroups = [
  {
    title: "Frontend Development",
    icon: Code2,
    description: "Building responsive and modern user interfaces.",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript ES6+",
      "Tailwind CSS",
      "shadcn/ui",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "State & Data Management",
    icon: Database,
    description: "Managing application state and API data.",
    skills: ["TanStack Query", "Jotai", "Redux", "REST APIs", "Zod"],
  },
  {
    title: "Performance & SEO",
    icon: Gauge,
    description: "Building fast and search-friendly applications.",
    skills: [
      "SSR & CSR",
      "Lazy Loading",
      "Image Optimization",
      "Virtualization",
      "Technical SEO",
      "Caching",
    ],
  },
  {
    title: "Authentication & Backend",
    icon: ShieldCheck,
    description: "Working with authentication and application data.",
    skills: ["Auth.js", "NextAuth", "Clerk", "Prisma", "MongoDB", "RBAC"],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    description: "Deploying and monitoring web applications.",
    skills: ["AWS EC2", "AWS S3", "Docker", "Vercel", "PostHog", "Git"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-12 sm:mb-16">
          <p className="mb-3 font-mono text-sm text-blue-400">
            {"// 02. Technical Skills"}
          </p>

          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
            My Tech <span className="text-blue-500">Stack.</span>
          </h2>

          <p className="mt-4 max-w-2xl text-gray-400">
            Technologies and tools I use to build scalable, performant and
            user-friendly applications.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => {
            const Icon = group.icon;

            return (
              <div
                key={group.title}
                className="group rounded-2xl border border-white/10 bg-[#0d1321] p-4 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 sm:p-6"
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="rounded-xl border border-blue-500/20 bg-blue-500/10 p-3">
                    <Icon size={22} className="text-blue-400" />
                  </div>

                  <h3 className="min-w-0 break-words text-sm font-semibold text-white sm:text-base">{group.title}</h3>
                </div>

                <p className="mb-6 text-sm leading-6 text-gray-500">
                  {group.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-gray-300 transition hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
