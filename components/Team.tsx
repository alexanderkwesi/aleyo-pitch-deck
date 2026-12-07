// components/Team.tsx
const tags = ["AI Builder", "Educator", "Entrepreneur", "Technologist"];

export default function Team() {
  return (
    <section id="team">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 max-w-2xl">
          <p className="section-eyebrow">Leadership</p>
          <h2 className="section-title">Founder</h2>
        </div>

        <div className="overflow-hidden rounded-3xl border border-amber-100 bg-gradient-to-br from-amber-50/70 via-white to-rose-50/30 p-8 shadow-sm sm:p-12">
          <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-center">
            <div className="flex h-24 w-24 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 via-yellow-400 to-amber-500 text-3xl font-bold text-white shadow-xl shadow-amber-300/40">
              AK
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                Alexander Oluwaseun Kwesi
              </h3>
              <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-amber-600">
                Founder & CEO
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                Technologist, AI Builder, Educator, and Entrepreneur. Passionate
                about making software creation accessible to everyone through
                the power of artificial intelligence.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-amber-200 bg-white px-3 py-1 text-xs font-medium text-amber-700 transition-colors hover:border-amber-300 hover:bg-amber-50"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}