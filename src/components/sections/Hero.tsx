import {
  ArrowDown,
  ArrowUpRight,
  Terminal,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-24 sm:px-6 sm:pt-28"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">
        {/* Left Content */}
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/5 px-4 py-2 text-sm text-green-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            Available for opportunities
          </div>

          <p className="mb-4 font-mono text-sm text-blue-400">
            {"<Hello World />"}
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl xl:text-7xl">
            I'm Rushikesh
            <span className="mt-2 block text-blue-500">Shinde.</span>
          </h1>

          <h2 className="mt-6 text-lg font-medium text-gray-300 sm:text-2xl">
            Frontend Developer
            <span className="text-blue-500"> | </span>
            React.js & Next.js
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-gray-400">
            I build modern, scalable and user-friendly web applications.
            Passionate about clean UI, frontend performance and creating
            meaningful digital experiences.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-500"
            >
              Explore My Work
              <ArrowUpRight size={18} />
            </a>

            <a
              href="#contact"
              className="rounded-lg border border-white/15 px-6 py-3 font-medium text-gray-300 transition hover:border-blue-500 hover:text-blue-400"
            >
              Contact Me
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-10 flex items-center gap-5">
            <a
              href="https://github.com/ShindeR22"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-gray-400 transition hover:text-white"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.93.1-.72.39-1.21.71-1.49-2.47-.28-5.07-1.24-5.07-5.51 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.28-2.6 5.22-5.08 5.5.4.35.76 1.03.76 2.08v3.07c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
            </a>

            <a
              href="https://www.linkedin.com/in/rushikeshshinde2205/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-gray-400 transition hover:text-blue-400"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.45H4.97V9h2.96v9.45ZM6.45 7.71a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12 10.74h-2.96v-4.6c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.77 1.2-1.77 2.43v4.68H9.23V9h2.84v1.29h.04c.4-.74 1.36-1.53 2.8-1.53 3 0 3.54 1.97 3.54 4.53v5.16Z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Right Developer Terminal */}
        <div className="relative">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1321] shadow-2xl shadow-blue-950/30">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-red-500" />
                <span className="h-3 w-3 rounded-full bg-yellow-500" />
                <span className="h-3 w-3 rounded-full bg-green-500" />
              </div>

              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Terminal size={14} />
                developer.ts
              </div>

              <span className="text-xs text-gray-600">TS</span>
            </div>

            <div className="overflow-x-auto p-6 font-mono text-sm leading-8 sm:p-8">
              <p className="text-gray-500">{"// A little about me"}</p>

              <p>
                <span className="text-purple-400">const</span>{" "}
                <span className="text-blue-300">developer</span> = {"{"}
              </p>

              <div className="pl-5">
                <p>
                  <span className="text-sky-300">name</span>:{" "}
                  <span className="text-green-400">"Rushikesh"</span>,
                </p>
                <p>
                  <span className="text-sky-300">role</span>:{" "}
                  <span className="text-green-400">"Frontend Developer"</span>,
                </p>
                <p>
                  <span className="text-sky-300">location</span>:{" "}
                  <span className="text-green-400">"Pune, India"</span>,
                </p>
                <p>
                  <span className="text-sky-300">stack</span>: [
                </p>
                <div className="pl-5 text-green-400">
                  <p>"React.js",</p>
                  <p>"Next.js",</p>
                  <p>"TypeScript",</p>
                  <p>"Tailwind CSS"</p>
                </div>
                <p>],</p>
                <p>
                  <span className="text-sky-300">passion</span>:{" "}
                  <span className="text-green-400">"Building products"</span>
                </p>
              </div>

              <p>{"};"}</p>

              <p className="mt-5 text-gray-500">
                {"// Let's build something amazing!"}
              </p>
              <p className="text-blue-400">
                <span className="text-purple-400">export default</span>{" "}
                developer;
                <span className="ml-1 inline-block h-4 w-2 animate-pulse bg-blue-400 align-middle" />
              </p>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-5 -z-10 h-32 w-32 rounded-full bg-blue-600/20 blur-3xl" />
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 text-gray-500 transition hover:text-blue-400 md:block"
      >
        <ArrowDown className="animate-bounce" />
      </a>
    </section>
  );
}
