// components/Product.tsx
const features = [
  { name: "AI Planning", color: "from-amber-400 to-yellow-500", bg: "bg-amber-50", border: "border-amber-100" },
  { name: "AI Design", color: "from-rose-400 to-pink-500", bg: "bg-rose-50", border: "border-rose-100" },
  { name: "AI Development", color: "from-cyan-400 to-sky-500", bg: "bg-cyan-50", border: "border-cyan-100" },
  { name: "AI Deployment", color: "from-violet-400 to-purple-500", bg: "bg-violet-50", border: "border-violet-100" },
  { name: "AI Testing", color: "from-emerald-400 to-green-500", bg: "bg-emerald-50", border: "border-emerald-100" },
  { name: "AI Maintenance", color: "from-orange-400 to-amber-500", bg: "bg-orange-50", border: "border-orange-100" },
];

export default function Product() {
  return (
    <section id="product" className="py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-amber-600">
            What We Build
          </p>
          <h2 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Product Overview
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            Six AI-powered agents working together to take your idea from concept to production.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <div
              key={f.name}
              className={`group relative overflow-hidden rounded-2xl border ${f.border} bg-white p-8 transition-all hover:-translate-y-1 hover:shadow-xl`}
            >
              <div className={`mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${f.color} text-sm font-bold text-white shadow-md`}>
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="text-xl font-semibold text-slate-900">{f.name}</h3>
              <div className={`mt-4 h-1 w-12 rounded-full bg-gradient-to-r ${f.color}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}