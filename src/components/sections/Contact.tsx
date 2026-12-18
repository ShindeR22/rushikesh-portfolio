import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Send,
} from "lucide-react";

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "rushikeshshinde2205@gmail.com",
    href: "mailto:rushikeshshinde2205@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 7558250015",
    href: "tel:+917558250015",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Pune, Maharashtra, India",
    href: "https://maps.google.com/?q=Pune,Maharashtra",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 sm:mb-16">
          <p className="mb-3 font-mono text-sm text-blue-400">
            {"// 05. Get In Touch"}
          </p>

          <h2 className="text-3xl font-bold sm:text-5xl">
            Let's Work <span className="text-blue-500">Together.</span>
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-gray-400">
            Looking for a frontend developer or have an interesting project? I'd
            love to hear from you.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Contact Information */}
          <div>
            <h3 className="mb-6 text-2xl font-semibold text-white">
              Let's connect.
            </h3>

            <p className="mb-8 max-w-md leading-7 text-gray-400">
              I'm open to frontend development opportunities, collaborations and
              interesting projects. Feel free to reach out.
            </p>

            <div className="space-y-4">
              {contactDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.label === "Location" ? "_blank" : undefined}
                    rel={item.label === "Location" ? "noreferrer" : undefined}
                    className="group flex items-center gap-4 rounded-xl border border-white/10 bg-[#0d1321] p-4 transition hover:border-blue-500/40"
                  >
                    <div className="rounded-lg bg-blue-500/10 p-3">
                      <Icon size={21} className="text-blue-400" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-gray-500">{item.label}</p>
                      <p className="break-all text-sm text-gray-200">
                        {item.value}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="text-gray-500 transition group-hover:text-blue-400"
                    />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Contact CTA */}
          <div className="flex flex-col justify-center rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/10 to-[#0d1321] p-6 sm:p-10">
            <div className="mb-6 w-fit rounded-xl border border-blue-500/20 bg-blue-500/10 p-4">
              <Send size={28} className="text-blue-400" />
            </div>

            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              Have a project in mind?
            </h3>

            <p className="mt-4 leading-7 text-gray-400">
              Let's discuss how I can help you build something useful, scalable
              and impactful.
            </p>

            <a
              href="https://wa.me/917558250015?text=Hi%20Rushikesh%2C%20I%27d%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex w-fit items-center gap-3 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-500"
            >
              Say Hello
              <ArrowUpRight size={18} />
            </a>

            <div className="mt-10 flex items-center gap-5 border-t border-white/10 pt-7">
              <a
                href="https://github.com/ShindeR22"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-gray-400 transition hover:text-white"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" width="23" height="23" fill="currentColor"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.93.1-.72.39-1.21.71-1.49-2.47-.28-5.07-1.24-5.07-5.51 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.28-2.6 5.22-5.08 5.5.4.35.76 1.03.76 2.08v3.07c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" /></svg>
              </a>

              <a
                href="https://www.linkedin.com/in/rushikeshshinde2205/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-gray-400 transition hover:text-blue-400"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" width="23" height="23" fill="currentColor"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.45H4.97V9h2.96v9.45ZM6.45 7.71a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12 10.74h-2.96v-4.6c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.77 1.2-1.77 2.43v4.68H9.23V9h2.84v1.29h.04c.4-.74 1.36-1.53 2.8-1.53 3 0 3.54 1.97 3.54 4.53v5.16Z" /></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
