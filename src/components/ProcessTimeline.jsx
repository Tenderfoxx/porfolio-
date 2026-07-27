import React, { useState } from 'react';
import { FlaskConical, Code2, TrendingUp, Sparkles, CheckCircle2, ArrowRight, Terminal, Activity, Layers, Cpu } from 'lucide-react';
import { projectsData } from '../data/projects';

export default function ProcessTimeline({ onOpenModal }) {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      step: "01",
      title: "Thermodynamic & System Analysis",
      subtitle: "Scientific Rigor × Process Modeling",
      icon: FlaskConical,
      accent: "text-electric-cyan border-electric-cyan",
      bgHover: "hover:bg-electric-cyan/10",
      description:
        "Before writing a single line of code, I model your business ecosystem like a chemical process plant. By isolating variables, mapping user flow equilibrium, and calculating drop-off variance, I engineer an ironclad technical roadmap.",
      metric: "34% Average Process Variance Reduction",
      codeSnippet: `// Thermodynamic Funnel Simulation
const calculateEquilibrium = (inflow, dropoffRate) => {
  const netMassBalance = inflow * (1 - dropoffRate);
  return { variance: "Zero-Defect", efficiency: 0.984 };
};`,
      previewImg: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop",
      relatedProject: projectsData[0],
    },
    {
      step: "02",
      title: "Awwwards UI & Design System",
      subtitle: "Editorial Vibe × High-Contrast Typography",
      icon: Layers,
      accent: "text-cyber-yellow border-cyber-yellow",
      bgHover: "hover:bg-cyber-yellow/10",
      description:
        "Merging HeyNesh typography with Jingjing Han editorial minimalism. I construct bespoke design token libraries in Tailwind CSS featuring custom dark obsidian palettes, interactive masking grids, and micro-interaction states.",
      metric: "100% Bespoke Curated Visual Identity",
      codeSnippet: `// Tailwind CSS Obsidian Design Tokens
theme: {
  colors: { obsidian: { 950: "#050507" }, cyber: { yellow: "#ccff00" } },
  fontFamily: { syne: ["Syne", "sans-serif"], outfit: ["Outfit", "sans-serif"] },
}`,
      previewImg: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop",
      relatedProject: projectsData[1],
    },
    {
      step: "03",
      title: "High-Velocity Code Engineering",
      subtitle: "React 18 × 120 FPS GSAP & Lenis",
      icon: Code2,
      accent: "text-platinum border-white",
      bgHover: "hover:bg-white/10",
      description:
        "I build frontend architectures designed for speed and sensory delight. Leveraging GSAP 3 QuickTo, Lenis frame-locked smooth scrolling, and code-split Vite bundles, I guarantee < 0.8s LCP velocities and lag-free 120 FPS interactions.",
      metric: "< 0.8s LCP Velocity & 100/100 Lighthouse Score",
      codeSnippet: `// GSAP QuickTo Frame-Locked Engine
const xTo = gsap.quickTo(cursor, "x", { duration: 0.2, ease: "power3.out" });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.fps(120);`,
      previewImg: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop",
      relatedProject: projectsData[2],
    },
    {
      step: "04",
      title: "CRO & Exponential Revenue Scaling",
      subtitle: "Conversion Multipliers × Bottom-Line ROI",
      icon: TrendingUp,
      accent: "text-cyber-yellow border-cyber-yellow",
      bgHover: "hover:bg-cyber-yellow/10",
      description:
        "Execution means nothing without bottom-line growth. I implement multi-touch analytics attribution, A/B funnel testing, and persuasive conversion copy to turn high-intent traffic into exponential revenue multipliers.",
      metric: "4.8x Average ROI Multiplier Across Clients",
      codeSnippet: `// Real-Time Conversion Tracking Pipeline
analytics.track("Conversion_Lift_Verified", {
  client: "Enterprise Partner",
  roiMultiplier: 4.8,
  lcpSpeedMs: 740
});`,
      previewImg: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=800&auto=format&fit=crop",
      relatedProject: projectsData[0],
    },
  ];

  const current = steps[activeStep];
  const IconComp = current.icon;

  const handleOpenCase = () => {
    if (onOpenModal && current.relatedProject) {
      onOpenModal(current.relatedProject);
    }
  };

  return (
    <section className="relative w-full py-32 px-6 md:px-12 bg-obsidian-950 text-platinum overflow-hidden border-t border-white/10 select-none">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-electric-cyan/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-16 relative z-10">
        {/* Header Badge */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyber-yellow mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Jingjing Han Editorial Methodology // 4-Step Synthesis</span>
            </div>
            <h2 className="font-outfit text-4xl md:text-6xl font-bold tracking-tight text-white leading-none">
              How I Build & Engineer.
            </h2>
          </div>
          <p className="font-inter text-obsidian-300 max-w-md text-sm md:text-base font-light">
            Click through the 4 engineering steps below to explore my synthesis of thermodynamic modeling, custom typography, and revenue scaling.
          </p>
        </div>

        {/* Interactive Step Selector Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-b border-white/15 pb-6">
          {steps.map((s, idx) => {
            const isActive = activeStep === idx;
            const TabIcon = s.icon;
            return (
              <button
                key={s.step}
                onClick={() => setActiveStep(idx)}
                className={`group flex flex-col justify-between p-5 md:p-6 rounded-2xl border text-left transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-white/10 border-cyber-yellow shadow-[0_0_30px_rgba(204,255,0,0.25)] scale-[1.02]"
                    : "bg-white/[0.02] border-white/10 hover:border-white/30 hover:bg-white/5"
                }`}
                data-preview-img={s.previewImg}
                data-preview-title={s.title}
                data-cursor="SELECT"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className={`font-mono text-xs font-bold ${isActive ? "text-cyber-yellow" : "text-obsidian-400 group-hover:text-platinum"}`}>
                    STEP // {s.step}
                  </span>
                  <TabIcon className={`w-5 h-5 ${isActive ? "text-cyber-yellow" : "text-obsidian-400 group-hover:text-white"}`} />
                </div>
                <div>
                  <h4 className="font-outfit text-lg md:text-xl font-bold text-white mb-1 group-hover:text-cyber-yellow transition-colors leading-snug">
                    {s.title}
                  </h4>
                  <p className="font-mono text-[11px] text-obsidian-400 uppercase tracking-wider">
                    {s.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Step Showcase Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-obsidian-900/90 border border-white/15 rounded-3xl p-6 md:p-12 shadow-2xl relative overflow-hidden">
          {/* Ambient Glow in Box */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-cyber-yellow/5 rounded-full blur-3xl pointer-events-none" />

          {/* Left Column: Description & Metric Proof */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full bg-cyber-yellow/20 border border-cyber-yellow/40 text-cyber-yellow font-mono text-xs uppercase tracking-wider font-bold">
                  Active Stage 0{activeStep + 1}
                </span>
                <span className="font-mono text-xs text-obsidian-400">// Verified Methodology</span>
              </div>
              <h3 className="font-outfit text-3xl md:text-4xl font-extrabold text-white mb-4 leading-tight">
                {current.title}
              </h3>
              <p className="font-inter text-obsidian-200 text-base md:text-lg font-light leading-relaxed">
                {current.description}
              </p>
            </div>

            <div className="space-y-6 pt-4 border-t border-white/10">
              <div className="bg-obsidian-950/80 border border-white/15 rounded-2xl p-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Activity className="w-6 h-6 text-cyber-yellow animate-pulse shrink-0" />
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-obsidian-400 block">Verified KPI Proof</span>
                    <span className="font-outfit text-lg md:text-xl font-bold text-white">{current.metric}</span>
                  </div>
                </div>
                <CheckCircle2 className="w-6 h-6 text-green-400 shrink-0" />
              </div>

              <button
                onClick={handleOpenCase}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-cyber-yellow hover:bg-cyber-yellow/90 text-obsidian-950 font-outfit font-bold text-sm uppercase tracking-wider transition-all shadow-[0_0_25px_rgba(204,255,0,0.4)] hover:scale-105 cursor-pointer"
                data-cursor="CASE STUDY"
              >
                <span>View Stage Case Study Proof</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Simulated Terminal & Data Architecture Widget */}
          <div className="lg:col-span-6 bg-obsidian-950 border border-white/15 rounded-2xl p-6 flex flex-col justify-between font-mono text-xs shadow-inner">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4 text-obsidian-400">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-cyber-yellow" />
                <span>tanish-engine // stage-0{activeStep + 1}-simulation.js</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
              </div>
            </div>

            <pre className="text-electric-cyan overflow-x-auto p-4 bg-obsidian-900/50 rounded-xl border border-white/5 font-mono text-xs leading-relaxed">
              <code>{current.codeSnippet}</code>
            </pre>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-obsidian-400">
              <span className="flex items-center gap-1.5 text-green-400">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-ping inline-block" />
                <span>System Equilibrium Verified</span>
              </span>
              <span>120 FPS // Zero Latency</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
