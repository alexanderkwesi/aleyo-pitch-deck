// components/Solution.tsx
const benefits = [
  "AI-powered digital product team in one platform",
  "From idea to deployed software in a single workflow",
  "No-code interface with production-grade output",
  "Built-in testing, deployment, and maintenance",
];

export default function Solution() {
  return (
    <section id="solution">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-3xl border border-amber-100 bg-gradient-to-br from-amber-50/80 via-white to-amber-50/40 p-8 shadow-sm sm:p-12 lg:p-16">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="section-eyebrow">The Answer</p>
              <h2 className="section-title">The Solution</h2>
              <p className="mt-6 text-lg leading-relaxed text-slate-600">
                Aleyo acts as an AI-powered digital product team, helping users
                create, build, deploy, and manage software from a single
                platform.
              </p>

              <ul className="mt-8 space-y-4">
                {benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-yellow-500 text-[10px] font-bold text-white">
                      ✓
                    </span>
                    <span className="text-sm font-medium text-slate-700">
                      {b}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-amber-100 via-rose-100 to-cyan-100 p-1 shadow-inner">
                <div className="flex h-full items-center justify-center rounded-[1.4rem] bg-white/80 backdrop-blur">
                  <div className="text-center">
                    <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 via-yellow-400 to-amber-500 shadow-xl shadow-amber-300/40">
                      <span className="text-3xl font-bold text-white">A</span>
                    </div>
                    <p className="text-sm font-semibold text-slate-700">
                      One Platform
                    </p>
                    <p className="text-xs text-slate-500">
                      Infinite Possibilities
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}