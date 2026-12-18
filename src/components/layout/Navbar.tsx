import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#080b14]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <a href="#home" className="text-xl font-bold tracking-tight">
          <span className="text-blue-500">{"<"}</span>
          Rushikesh
          <span className="text-blue-500">{"/>"}</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-gray-400 transition hover:text-blue-400"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="/resume/Rushikesh_Shinde_Resume.pdf"
          download="Rushikesh_Shinde_Resume.pdf"
          className="hidden items-center gap-2 rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-blue-500 md:flex"
        >
          Download CV
        </a>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-white md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isOpen && (
        <div className="flex flex-col gap-5 border-t border-white/10 bg-[#080b14] px-6 py-6 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-gray-300 hover:text-blue-400"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/resume/Rushikesh_Shinde_Resume.pdf"
            download="Rushikesh_Shinde_Resume.pdf"
            onClick={() => setIsOpen(false)}
            className="w-fit rounded-lg bg-blue-600 px-5 py-2 text-sm text-white"
          >
            Download CV
          </a>
        </div>
      )}
    </nav>
  );
}
