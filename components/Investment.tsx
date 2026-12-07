// components/Investment.tsx
export default function Investment() {
  return (
    <section id="investment">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-400 via-yellow-400 to-amber-500 p-8 text-center shadow-xl shadow-amber-300/30 sm:p-16">
          {/* Colored wave accents */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-rose-400/30 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-cyan-400/30 blur-3xl" />
            <div className="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-400/20 blur-3xl" />
          </div>

          <div className="relative">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-slate-800">
              For Investors
            </p>
            <h2 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Investment Opportunity
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-800">
              Join us in building the next generation AI development platform.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a
                href="mailto:invest@aleyo.ai"
                className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-8 py-4 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-[1.03] hover:shadow-xl active:scale-100"
              >
                Schedule Meeting
              </a>
              <a
                href="#waitlist"
                className="inline-flex items-center justify-center rounded-xl border-2 border-slate-900/20 bg-white/50 px-8 py-4 text-sm font-semibold text-slate-900 backdrop-blur transition-all duration-300 hover:bg-white"
              >
                Download Deck
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}