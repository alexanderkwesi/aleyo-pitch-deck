"use client";
import { ReactNode } from "react";
import { motion } from "framer-motion";

const Reveal = ({ children, i = 0, className = "" }: { children: ReactNode; i?: number; className?: string }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay: i * 0.08 }}>
    {children}
  </motion.div>
);
const Head = ({ e, t, l, dark }: { e: string; t: string; l?: string; dark?: boolean }) => (
  <Reveal className="mb-14 max-w-2xl">
    <span className="eyebrow">{e}</span>
    <h2 className={`h2 ${dark ? "!text-white" : ""}`}>{t}</h2>
    {l && <p className={`lede ${dark ? "!text-slate-400" : ""}`}>{l}</p>}
  </Reveal>
);
const Sec = ({ id, children }: { id: string; children: ReactNode }) => (
  <section id={id} className="sec"><div className="wrap">{children}</div></section>
);

const tones = [
  { g: "from-amber-400 to-yellow-500", bg: "bg-amber-50", t: "text-amber-600" },
  { g: "from-rose-400 to-pink-500", bg: "bg-rose-50", t: "text-rose-600" },
  { g: "from-cyan-400 to-sky-500", bg: "bg-cyan-50", t: "text-cyan-600" },
  { g: "from-violet-400 to-purple-500", bg: "bg-violet-50", t: "text-violet-600" },
  { g: "from-emerald-400 to-green-500", bg: "bg-emerald-50", t: "text-emerald-600" },
  { g: "from-orange-400 to-amber-500", bg: "bg-orange-50", t: "text-orange-600" },
];

const problems = [
  ["Expensive", "Traditional development costs thousands of dollars."],
  ["Slow", "Idea-to-launch stretches across months, delaying market entry."],
  ["Inaccessible", "Millions of entrepreneurs lack technical co-founders or teams."],
];
export const Problem = () => (
  <Sec id="problem">
    <Head e="The Challenge" t="Building software is broken." l="It remains expensive, slow, and out of reach for millions of entrepreneurs." />
    <div className="grid gap-5 md:grid-cols-3">
      {problems.map(([t, d], i) => (
        <Reveal key={t} i={i}>
          <div className="card h-full">
            <div className={`mb-6 grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br ${tones[i + 1].g} font-bold text-white`}>!</div>
            <h3 className="text-xl font-semibold">{t}</h3>
            <p className="mt-2 leading-relaxed text-slate-600">{d}</p>
          </div>
        </Reveal>
      ))}
    </div>
  </Sec>
);

const benefits = ["An AI-powered digital product team in one platform", "From idea to deployed software in a single workflow", "No-code interface with production-grade output", "Built-in testing, deployment, and maintenance"];
export const Solution = () => (
  <Sec id="solution">
    <Reveal className="grid items-center gap-12 rounded-[2.5rem] border border-amber-100 bg-gradient-to-br from-amber-50 via-white to-rose-50/50 p-8 sm:p-14 lg:grid-cols-2">
      <div>
        <span className="eyebrow">The Answer</span>
        <h2 className="h2">One platform. A whole product team.</h2>
        <p className="lede">Aleyo helps anyone create, build, deploy, and manage software from a single place.</p>
        <ul className="mt-8 space-y-4">
          {benefits.map((b) => (
            <li key={b} className="flex gap-3"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-amber-400 to-yellow-500 text-xs font-bold text-white">✓</span><span className="font-medium text-slate-700">{b}</span></li>
          ))}
        </ul>
      </div>
      <div className="grid aspect-square place-items-center rounded-[2rem] bg-white/80 shadow-inner">
        <div className="text-center">
          <div className="mx-auto mb-5 grid h-24 w-24 place-items-center rounded-3xl bg-gradient-to-br from-amber-300 to-amber-500 text-4xl font-bold text-white shadow-xl shadow-amber-300/50">A</div>
          <p className="font-semibold">One Platform</p>
          <p className="text-sm text-slate-500">Infinite Possibilities</p>
        </div>
      </div>
    </Reveal>
  </Sec>
);

const features = [
  ["AI Planning", "Turns a rough idea into scope, pages, and a build plan."],
  ["AI Design", "Generates on-brand layouts, color, and components."],
  ["AI Development", "Writes clean, production-grade code end to end."],
  ["AI Deployment", "Ships to the web with one click."],
  ["AI Testing", "Checks flows, responsiveness, and bugs before you launch."],
  ["AI Maintenance", "Keeps your product updated and healthy after launch."],
];
export const Product = () => (
  <Sec id="product">
    <Head e="What We Build" t="Six agents. One workflow." l="Specialized AI agents work together to take your idea from concept to production." />
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {features.map(([n, d], i) => (
        <Reveal key={n} i={i}>
          <div className="card h-full">
            <div className="mb-5 flex items-center justify-between">
              <span className={`grid h-11 w-11 place-items-center rounded-2xl ${tones[i].bg} text-sm font-bold ${tones[i].t}`}>0{i + 1}</span>
              <span className={`h-1 w-10 rounded-full bg-gradient-to-r ${tones[i].g}`} />
            </div>
            <h3 className="text-xl font-semibold">{n}</h3>
            <p className="mt-2 leading-relaxed text-slate-600">{d}</p>
          </div>
        </Reveal>
      ))}
    </div>
  </Sec>
);

const market = [["$100B+", "TAM", "Total Addressable Market", "100%"], ["$40B+", "SAM", "Serviceable Available Market", "60%"], ["$10B+", "SOM", "Serviceable Obtainable Market", "30%"]];
export const Market = () => (
  <Sec id="market">
    <Head e="Opportunity" t="A massive, expanding market." l="AI-assisted software creation is reshaping every industry." />
    <div className="grid gap-5 md:grid-cols-3">
      {market.map(([v, l, d, w], i) => (
        <Reveal key={l} i={i}>
          <div className="card h-full">
            <p className={`text-5xl font-semibold tracking-tight ${tones[i].t}`}>{v}</p>
            <p className="mt-3 text-lg font-semibold">{l}</p>
            <p className="text-sm text-slate-500">{d}</p>
            <div className="mt-6 h-2 rounded-full bg-slate-100"><div className={`h-2 rounded-full bg-gradient-to-r ${tones[i].g}`} style={{ width: w }} /></div>
          </div>
        </Reveal>
      ))}
    </div>
  </Sec>
);

const models = [
  ["Subscription", "Monthly plans for individuals and teams"],
  ["Enterprise", "Custom contracts for large organizations"],
  ["Marketplace", "Revenue share on AI-built templates"],
  ["API Sales", "Pay-per-use access to Aleyo's AI engine"],
  ["White Label", "Licensed platform for agencies and partners"],
];
export const BusinessModel = () => (
  <Sec id="business-model">
    <Head e="Revenue" t="Five ways we earn." />
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
      {models.map(([n, d], i) => (
        <Reveal key={n} i={i} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
          <div className={`h-full rounded-3xl border border-white p-7 ${tones[i].bg} transition hover:-translate-y-1 hover:shadow-lg`}>
            <div className={`mb-5 h-1 w-10 rounded-full bg-gradient-to-r ${tones[i].g}`} />
            <h3 className="text-lg font-semibold">{n}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p>
          </div>
        </Reveal>
      ))}
    </div>
  </Sec>
);

const wins = ["Multi-Agent AI Architecture", "End-to-End Development", "One-Click Deployment", "Built-In Business Intelligence"];
export const Advantage = () => (
  <section id="advantage" className="sec bg-slate-900">
    <div className="wrap">
      <Head dark e="Our Edge" t="Why Aleyo wins." l="A moat built on architecture, not just prompts." />
      <div className="grid gap-4 sm:grid-cols-2">
        {wins.map((w, i) => (
          <Reveal key={w} i={i}>
            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 text-lg font-medium text-white transition hover:border-amber-400/50">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-amber-400 text-sm font-bold text-slate-900">✓</span>{w}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const road = [["Q1", "Beta Launch", "Public beta with core AI agents and waitlist onboarding"], ["Q2", "AI Marketplace", "Template marketplace for AI-built apps and components"], ["Q3", "Enterprise Suite", "Team collaboration, SSO, and advanced governance"], ["Q4", "Global Expansion", "Multi-language support and regional infrastructure"]];
export const Roadmap = () => (
  <Sec id="roadmap">
    <Head e="Timeline" t="From beta to global scale." l="A clear path, delivered quarter by quarter." />
    <div className="grid gap-5 md:grid-cols-4">
      {road.map(([q, t, d], i) => (
        <Reveal key={q} i={i}>
          <div className="card h-full">
            <span className={`inline-block rounded-full bg-gradient-to-r ${tones[i].g} px-3 py-1 text-xs font-bold text-white`}>{q}</span>
            <h3 className="mt-4 text-lg font-semibold">{t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p>
          </div>
        </Reveal>
      ))}
    </div>
  </Sec>
);

export const Team = () => (
  <Sec id="team">
    <Head e="Leadership" t="Meet the founder." />
    <Reveal className="flex flex-col gap-8 rounded-[2.5rem] border border-amber-100 bg-gradient-to-br from-amber-50 via-white to-rose-50/40 p-8 sm:flex-row sm:items-center sm:p-12">
      <div className="grid h-28 w-28 shrink-0 place-items-center rounded-3xl bg-gradient-to-br from-amber-300 to-amber-500 text-4xl font-bold text-white shadow-xl shadow-amber-300/40">AK</div>
      <div>
        <h3 className="text-2xl font-semibold sm:text-3xl">Alexander Oluwaseun Kwesi</h3>
        <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-amber-600">Founder & CEO</p>
        <p className="mt-4 max-w-xl leading-relaxed text-slate-600">Passionate about making software creation accessible to everyone through the power of artificial intelligence.</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {["AI Builder", "Educator", "Entrepreneur", "Technologist"].map((t) => <span key={t} className="rounded-full border border-amber-200 bg-white px-3 py-1 text-xs font-medium text-amber-700">{t}</span>)}
        </div>
      </div>
    </Reveal>
  </Sec>
);