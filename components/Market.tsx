// components/Market.tsx
const metrics = [
  {
    value: "$100B+",
    label: "TAM",
    desc: "Total Addressable Market",
    color: "from-amber-400 to-yellow-500",
    text: "text-amber-600",
  },
  {
    value: "$40B+",
    label: "SAM",
    desc: "Serviceable Available Market",
    color: "from-rose-400 to-pink-500",
    text: "text-rose-600",
  },
  {
    value: "$10B+",
    label: "SOM",
    desc: "Serviceable Obtainable Market",
    color: "from-cyan-400 to-sky-500",
    text: "text-cyan-600",
  },
];

export default function Market() {
  return (
    <section id="market">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 max-w-2xl">
          <p className="section-eyebrow">Opportunity</p>
          <h2 className="section-title">Market Opportunity</h2>
          <p className="section-lede">
            A massive and rapidly expanding market for AI-assisted software
            creation across every industry.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="card card-hover text-center"
            >
              <div
                className={`mx-auto mb-6 h-1 w-16 rounded-full bg-gradient-to-r ${m.color}`}
              />
              <h3 className={`text-5xl font-bold ${m.text}`}>{m.value}</h3>
              <p className="mt-4 text-lg font-semibold text-slate-900">
                {m.label}
              </p>
              <p className="mt-2 text-sm text-slate-500">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}