import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

export default function Navbar({ onOpenModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Expertise", href: "#expertise" },
    { name: "Process", href: "#process" },
    { name: "Work", href: "#work" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-500 select-none">
      <div
        className={`w-full transition-all duration-500 ${
          scrolled
            ? "bg-obsidian-950/85 backdrop-blur-xl border-b border-white/10 py-4 shadow-2xl"
            : "bg-transparent py-6 md:py-8"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Brand Logo - Minimalist & Bold */}
          <a
            href="#"
            className="group flex items-center gap-2 font-syne text-xl md:text-2xl font-extrabold tracking-tight text-white transition-all hover:text-cyber-yellow"
            data-cursor="HOME"
          >
            <span>TANISH</span>
            <span className="text-cyber-yellow group-hover:translate-x-0.5 transition-transform inline-block">.</span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-widest text-obsidian-300">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-white transition-colors duration-300 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-cyber-yellow hover:after:w-full after:transition-all after:duration-300"
                data-cursor="NAVIGATE"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Button */}
          <div className="hidden md:flex items-center">
            <a
              href="#contact"
              className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-cyber-yellow text-white hover:text-obsidian-950 border border-white/15 hover:border-cyber-yellow font-outfit font-semibold text-xs uppercase tracking-wider transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-[0_0_25px_rgba(204,255,0,0.4)] hover:scale-105"
              data-cursor="CONNECT"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-obsidian-300 hover:text-white focus:outline-none"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 bg-obsidian-950/95 backdrop-blur-2xl border-b border-white/10 px-6 py-8 flex flex-col gap-6 font-mono text-sm uppercase tracking-widest text-obsidian-200 shadow-2xl animate-fadeIn">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-cyber-yellow transition-colors py-2 border-b border-white/5"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-4 px-6 py-3 rounded-xl bg-cyber-yellow text-obsidian-950 font-outfit font-bold text-center uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
}
