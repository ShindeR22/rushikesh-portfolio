import { ArrowUpRight, BriefcaseBusiness, Code2, Layers3 } from "lucide-react";

import { projects } from "../../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 sm:mb-16">
          <p className="mb-3 font-mono text-sm text-blue-400">
            {"// 04. Featured Projects"}
          </p>

          <h2 className="text-3xl font-bold sm:text-5xl">
            Things I've <span className="text-blue-500">Built.</span>
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-gray-400">
            A collection of professional products and real-world projects I've
            contributed to.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group flex min-w-0 flex-col rounded-2xl border border-white/10 bg-[#0d1321] p-4 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 sm:p-8"
            >
              <div className="mb-7 flex items-center justify-between">
                <div className="rounded-xl border border-blue-500/20 bg-blue-500/10 p-3">
                  <Code2 size={24} className="text-blue-400" />
                </div>

                <span className="font-mono text-sm text-gray-600">
                  0{project.id}
                </span>
              </div>

              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-blue-500/20 bg-blue-500/5 px-3 py-1 text-xs text-blue-400">
                  {project.status}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white transition group-hover:text-blue-400">
                {project.title}
              </h3>

              <p className="mt-2 text-sm font-medium text-gray-500">
                {project.category}
              </p>

              <p className="mt-5 flex-1 text-sm leading-7 text-gray-400">
                {project.description}
              </p>

              <div className="my-6 h-px bg-white/10" />

              <div className="mb-5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-white/5 px-2.5 py-1.5 font-mono text-xs text-gray-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2 text-sm text-blue-400">
                {project.status === "Professional Experience" ? (
                  <BriefcaseBusiness size={17} />
                ) : (
                  <Layers3 size={17} />
                )}

                <span>
                  {project.status === "Professional Experience"
                    ? "Professional Work"
                    : "Freelance Work"}
                </span>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-auto inline-flex items-center gap-1 rounded-md px-2 py-1 text-blue-400 transition hover:bg-blue-500/10 hover:text-blue-300"
                    aria-label={`View ${project.title} live website`}
                  >
                    View Live
                    <ArrowUpRight
                      size={17}
                      className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
