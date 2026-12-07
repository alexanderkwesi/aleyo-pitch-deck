// components/BusinessModel.tsx
const models = [
  { name: "Subscription", desc: "Monthly recurring plans for individuals and teams", color: "from-amber-400 to-yellow-500", bg: "bg-amber-50" },
  { name: "Enterprise", desc: "Custom contracts for large organizations", color: "from-rose-400 to-pink-500", bg: "bg-rose-50" },
  { name: "Marketplace", desc: "Revenue share on AI-built app templates", color: "from-cyan-400 to-sky-500", bg: "bg-cyan-50" },
  { name: "API Sales", desc: "Pay-per-use access to Aleyo's AI engine", color: "from-violet-400 to-purple-500", bg: "bg-violet-50" },
  { name: "White Label", desc: "Licensed platform for agencies and partners", color: "from-emerald-400 to-green-500", bg: "bg-emerald-50" },
];

export default function BusinessModel() {
  return (
    <section id="business-model" className="py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-amber-600">
            Revenue
          </p>
          <h2 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Business Model
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {models.map((m, i) => (
            <div
              key={m.name}
              className={`group rounded-2xl border border-slate-100 ${m.bg} p-6 transition-all hover:-translate-y-1 hover:shadow-lg`}
            >
              <div className={`mb-4 h-1 w-8 rounded-full bg-gradient-to-r ${m.color}`} />
              <h3 className="text-base font-bold text-slate-900">{m.name}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}