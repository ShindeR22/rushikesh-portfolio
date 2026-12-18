import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  CheckCircle2,
} from "lucide-react";

const responsibilities = [
  "Built frontend features for Shutter Studio and Shutter Drive using Next.js, TypeScript and shadcn/ui.",
  "Implemented direct browser-to-storage uploads using presigned URLs and multipart uploads.",
  "Developed large photo galleries with lazy loading, virtualization, image optimization and caching.",
  "Built an internal Sales Platform using Next.js, Prisma, MongoDB, Clerk and Zod.",
  "Created photographer dashboards, admin panels and client gallery workflows.",
  "Integrated TanStack Query, Jotai and PostHog across frontend applications.",
  "Deployed and maintained frontend applications on AWS EC2.",
];

const techStack = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "shadcn/ui",
  "TanStack Query",
  "Jotai",
  "Prisma",
  "MongoDB",
  "AWS",
];

export default function Experience() {
  return (
    <section id="experience" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 sm:mb-16">
          <p className="mb-3 font-mono text-sm text-blue-400">
            {"// 03. Professional Experience"}
          </p>

          <h2 className="text-3xl font-bold sm:text-5xl">
            My Career <span className="text-blue-500">Journey.</span>
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-gray-400">
            My professional journey, the products I've worked on and the impact
            I've contributed to.
          </p>
        </div>

        <div className="relative ml-3 border-l border-blue-500/30 pl-8 sm:ml-5 sm:pl-12">
          <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-4 border-[#080b14] bg-blue-500 shadow-[0_0_15px_#3b82f6]" />

          <div className="rounded-2xl border border-white/10 bg-[#0d1321] p-4 sm:p-8">
            <div className="flex flex-col justify-between gap-5 sm:flex-row">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-lg border border-green-500/20 bg-green-500/5 px-3 py-1.5 text-xs text-green-400">
                  <CheckCircle2 size={14} />
                  Currently Working
                </div>

                <h3 className="text-xl font-bold text-white sm:text-2xl">
                  Frontend Developer
                </h3>

                <p className="mt-2 text-base font-medium text-blue-400 sm:text-lg">
                  ShutterCloud Technologies Pvt. Ltd.
                </p>

                <p className="mt-1 text-sm text-gray-500">Founding Team</p>
              </div>

              <div className="flex flex-col gap-3 text-sm text-gray-400">
                <span className="flex items-center gap-2">
                  <CalendarDays size={16} className="text-blue-400" />
                  Oct 2024 – Present
                </span>

                <span className="flex items-center gap-2">
                  <MapPin size={16} className="text-blue-400" />
                  Pune, India
                </span>

                <span className="flex items-center gap-2">
                  <BriefcaseBusiness size={16} className="text-blue-400" />
                  Full-time
                </span>
              </div>
            </div>

            <div className="my-8 h-px bg-white/10" />

            <h4 className="mb-5 font-semibold text-white">
              Key Responsibilities & Contributions
            </h4>

            <div className="space-y-4">
              {responsibilities.map((item) => (
                <div key={item} className="flex gap-3">
                  <CheckCircle2
                    size={18}
                    className="mt-1 shrink-0 text-blue-400"
                  />
                  <p className="text-sm leading-7 text-gray-400">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <h4 className="mb-4 text-sm font-semibold text-gray-300">
                Technologies Used
              </h4>

              <div className="flex flex-wrap gap-2">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-blue-500/20 bg-blue-500/5 px-3 py-2 text-xs text-blue-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-blue-500/20 bg-blue-500/5 p-5">
              <p className="font-mono text-xs text-blue-400">
                CAREER PROGRESSION
              </p>
              <p className="mt-2 text-sm text-gray-300">
                Started as an Intern during the early startup phase and
                progressed to a full-time Frontend Developer as part of the
                founding team.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
