import {
  ArrowUpRight,
  Code2,
  Database,
  Rocket,
  Users,
} from "lucide-react";

const highlights = [
  {
    icon: Users,
    value: "10,000+",
    label: "Photographers",
  },
  {
    icon: Users,
    value: "150,000+",
    label: "End Clients",
  },
  {
    icon: Database,
    value: "60 TB",
    label: "Photo Uploads",
  },
  {
    icon: Rocket,
    value: "2 Years",
    label: "Experience",
  },
];

export default function About() {
  return (
    <section id="about" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-12 sm:mb-16">
          <p className="mb-3 font-mono text-sm text-blue-400">
            {"// 01. About Me"}
          </p>

          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
            A little about <span className="text-blue-500">me.</span>
          </h2>

          <p className="mt-4 max-w-2xl text-gray-400">
            Get to know my journey, experience and passion for building
            digital products.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* About Content */}
          <div>
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl border border-blue-500/20 bg-blue-500/10 p-3">
                <Code2 className="text-blue-400" size={24} />
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white">
                  Who am I?
                </h3>
                <p className="text-sm text-gray-500">
                  Frontend Developer from Pune, India
                </p>
              </div>
            </div>

            <div className="space-y-5 text-base leading-8 text-gray-400">
              <p>
                I'm <span className="font-semibold text-white">Rushikesh Shinde</span>,
                a Frontend Developer with 2 years of experience building
                modern websites and web applications.
              </p>

              <p>
                Currently, I'm working at{" "}
                <span className="font-medium text-blue-400">
                  ShutterCloud
                </span>
                , where I build scalable photography platforms using
                React, Next.js and TypeScript.
              </p>

              <p>
                I've worked on cloud photo storage, large image galleries,
                dashboards, authentication flows and internal business
                applications.
              </p>

              <p>
                Alongside my professional work, I build websites for
                real estate and photography businesses, focusing on
                responsive UI, performance and SEO.
              </p>
            </div>

            <a
              href="https://github.com/ShindeR22"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-blue-400 transition hover:text-blue-300"
            >
              Explore my GitHub
              <ArrowUpRight size={17} />
            </a>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="group min-w-0 rounded-2xl border border-white/10 bg-[#0d1321] p-4 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 sm:p-6"
                >
                  <Icon
                    size={24}
                    className="mb-5 text-blue-400 transition group-hover:scale-110 sm:mb-7"
                  />

                  <h3 className="break-words text-xl font-bold text-white sm:text-3xl">
                    {item.value}
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
