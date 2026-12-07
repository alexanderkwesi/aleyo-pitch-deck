// components/Problem.tsx
const problems = [
  {
    title: "Expensive",
    description:
      "Traditional development costs thousands of dollars and months of time.",
    color: "from-rose-400 to-rose-500",
    bg: "bg-rose-50/60",
    border: "border-rose-100",
  },
  {
    title: "Slow",
    description:
      "Idea-to-launch cycles stretch across months, delaying market entry.",
    color: "from-amber-400 to-amber-500",
    bg: "bg-amber-50/60",
    border: "border-amber-100",
  },
  {
    title: "Inaccessible",
    description:
      "Millions of entrepreneurs lack technical co-founders or teams.",
    color: "from-cyan-400 to-cyan-500",
    bg: "bg-cyan-50/60",
    border: "border-cyan-100",
  },
];

export default function Problem() {
  return (
    <section id="problem">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 max-w-2xl">
          <p className="section-eyebrow">The Challenge</p>
          <h2 className="section-title">The Problem</h2>
          <p className="section-lede">
            Building software remains expensive, slow, and inaccessible to
            millions of entrepreneurs.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {problems.map((p) => (
            <div
              key={p.title}
              className={`group relative overflow-hidden rounded-2xl border ${p.border} ${p.bg} p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/60`}
            >
              <div
                className={`mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${p.color} shadow-lg`}
              >
                <span className="text-2xl font-bold text-white">!</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}