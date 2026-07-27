import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // 1. Jingjing Han Word-by-Word Opacity Reveal Scrub
    const words = headlineRef.current.querySelectorAll('.reveal-word');
    gsap.fromTo(
      words,
      { opacity: 0.15, y: 15 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.05,
        ease: "power2.out",
        scrollTrigger: {
          trigger: headlineRef.current,
          start: "top 80%",
          end: "bottom 35%",
          scrub: 1,
        },
      }
    );

    // 2. Scroll-Triggered Line Drawing Separators
    gsap.fromTo(
      section.querySelectorAll('.line-draw'),
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.2,
        stagger: 0.3,
        ease: "expo.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const statement = "Most developers write code. Most engineers model systems. I synthesize chemical process analytics with high-velocity frontend architecture to drive exponential business ROI and zero-defect execution.";

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-32 px-6 md:px-12 bg-[#050507] text-platinum overflow-hidden border-b border-white/10 select-none"
    >
      {/* Swiss Editorial Grid Background Accent */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#14141a_1px,transparent_1px),linear-gradient(to_bottom,#14141a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-25 pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[600px] h-[600px] bg-cyber-yellow/5 blur-[200px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-16 relative z-10">
        {/* Top Scroll-Triggered Line Separator */}
        <div className="line-draw w-full h-px bg-gradient-to-r from-cyber-yellow via-white/20 to-transparent origin-left" />

        {/* Executive Header Badge */}
        <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-obsidian-400">
          <div className="flex items-center gap-2 text-cyber-yellow font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>Executive Thesis // Why This Synthesis Matters</span>
          </div>
          <span>Technical Consultancy // 2026</span>
        </div>

        {/* Jingjing Han Word-by-Word Opacity Reveal Statement (Pure Philosophy / No Redundant List!) */}
        <div ref={headlineRef} className="max-w-5xl py-4">
          <h2 className="font-outfit text-[clamp(2.2rem,5.2vw,5rem)] font-light leading-[1.12] tracking-tight text-white">
            {statement.split(" ").map((word, i) => {
              const isHighlight = word.includes("analytics") || word.includes("architecture") || word.includes("exponential") || word.includes("systems");
              return (
                <span
                  key={i}
                  className={`reveal-word inline-block mr-3.5 mb-2 transition-colors duration-300 ${
                    isHighlight ? "text-cyber-yellow font-medium underline decoration-white/20 hover:decoration-cyber-yellow cursor-pointer" : ""
                  }`}
                >
                  {word}
                </span>
              );
            })}
          </h2>
          <p className="mt-8 font-inter text-obsidian-300 text-lg md:text-xl max-w-2xl font-light leading-relaxed">
            By sitting at the convergence of scientific analysis, aesthetic web development, and strategic business growth, I deliver digital systems that perform with engineering certainty.
          </p>
        </div>

        {/* Bottom Scroll-Triggered Line Separator */}
        <div className="line-draw w-full h-px bg-gradient-to-r from-transparent via-white/20 to-cyber-yellow origin-right" />
      </div>
    </section>
  );
}
