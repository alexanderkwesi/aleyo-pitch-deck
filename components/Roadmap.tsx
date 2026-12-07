// components/Roadmap.tsx
const milestones = [
  {
    quarter: "Q1",
    title: "Beta Launch",
    desc: "Public beta with core AI agents and waitlist onboarding",
    color: "from-amber-400 to-yellow-500",
    bg: "bg-amber-50/60",
    border: "border-amber-100",
  },
  {
    quarter: "Q2",
    title: "AI Marketplace",
    desc: "Template marketplace for AI-built apps and components",
    color: "from-rose-400 to-pink-500",
    bg: "bg-rose-50/60",
    border: "border-rose-100",
  },
  {
    quarter: "Q3",
    title: "Enterprise Suite",
    desc: "Team collaboration, SSO, and advanced governance",
    color: "from-cyan-400 to-sky-500",
    bg: "bg-cyan-50/60",
    border: "border-cyan-100",
  },
  {
    quarter: "Q4",
    title: "Global Expansion",
    desc: "Multi-language support and regional infrastructure",
    color: "from-violet-400 to-purple-500",
    bg: "bg-violet-50/60",
    border: "border-violet-100",
  },
];

export default function Roadmap() {
  return (
    <section id="roadmap">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 max-w-2xl">
          <p className="section-eyebrow">Timeline</p>
          <h2 className="section-title">Roadmap</h2>
          <p className="section-lede">
            A clear path from beta to global scale, delivered quarter by
            quarter.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-amber-300 via-rose-300 to-violet-300 sm:left-1/2 sm:-translate-x-px" />

          <div className="space-y-8">
            {milestones.map((m, i) => (
              <div
                key={m.quarter}
                className={`relative flex flex-col gap-4 sm:flex-row sm:items-center ${
                  i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                }`}
              >
                <div className="absolute left-4 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-amber-400 to-yellow-500 shadow-md sm:left-1/2" />

                <div
                  className={`ml-12 flex-1 sm:ml-0 ${
                    i % 2 === 0 ? "sm:pr-12 sm:text-right" : "sm:pl-12 sm:text-left"
                  }`}
                >
                  <div
                    className={`rounded-2xl border ${m.border} ${m.bg} p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-200/60`}
                  >
                    <span
                      className={`inline-block rounded-full bg-gradient-to-r ${m.color} px-3 py-1 text-xs font-bold text-white`}
                    >
                      {m.quarter}
                    </span>
                    <h3 className="mt-3 text-xl font-bold text-slate-900">
                      {m.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {m.desc}
                    </p>
                  </div>
                </div>

                <div className="hidden flex-1 sm:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}