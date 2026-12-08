"use client";
import { motion } from "framer-motion";

const agents = ["Planning", "Design", "Development", "Deployment", "Testing", "Maintenance"];
const up = (i: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { delay: i * 0.1, duration: 0.7 } });

export default function Hero() {
  return (
    <section id="hero" className="wrap pb-24 pt-20 text-center lg:pt-28">
      <motion.span {...up(0)} className="eyebrow"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />Now onboarding early access</motion.span>
      <motion.h1 {...up(1)} className="mx-auto max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
        Your AI product team, <span className="gold-text">from idea to launch.</span>
      </motion.h1>
      <motion.p {...up(2)} className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-slate-600 sm:text-xl">
        Build websites, applications, and AI solutions with an intelligent team of agents that plan, design, code, test, and deploy for you.
      </motion.p>
      <motion.div {...up(3)} className="mt-10 flex flex-wrap justify-center gap-3">
        <a href="#waitlist" className="btn-gold">Request Demo →</a>
        <a href="/components/Aleyo-Pitch-Deck.pptx" download ="Aleyo-Pitch-Deck.pptx" className="btn-ghost">↓ Download Pitch Deck</a>
      </motion.div>

      <motion.div {...up(5)} className="mx-auto mt-20 max-w-3xl rounded-3xl border border-slate-200 bg-white/80 p-3 text-left shadow-2xl shadow-amber-200/40 backdrop-blur">
        <div className="flex items-center gap-1.5 px-3 py-2">
          {["bg-rose-300", "bg-amber-300", "bg-emerald-300"].map((c) => <span key={c} className={`h-2.5 w-2.5 rounded-full ${c}`} />)}
          <span className="ml-3 text-xs text-slate-400">aleyo — building “Bloom Bakery”</span>
        </div>
        <div className="grid gap-2 rounded-2xl bg-slate-900 p-5 sm:grid-cols-2">
          {agents.map((a, i) => (
            <div key={a} className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3 text-sm text-slate-200">
              <span className="flex items-center gap-3"><span className="text-xs font-bold text-amber-400">0{i + 1}</span>{a} Agent</span>
              <span className={`text-xs ${i < 4 ? "text-emerald-400" : "text-amber-300"}`}>{i < 4 ? "✓ Done" : "● Running"}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
