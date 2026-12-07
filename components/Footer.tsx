import Logo from "./Logo";

const cols = [
  ["Product", [["Features", "#product"], ["Roadmap", "#roadmap"], ["Market", "#market"]]],
  ["Company", [["Team", "#team"], ["Business Model", "#business-model"], ["Investors", "#investment"]]],
  ["Get Started", [["Waitlist", "#waitlist"], ["Pitch Deck", "/Aleyo-Pitch-Deck.pptx"], ["Contact", "mailto:hello@aleyo.ai"]]],
] as const;

export default function Footer() {
  return (
    <>
      <section id="investment" className="px-6 pb-24">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-slate-900 px-8 py-16 text-center sm:py-20">
          <div aria-hidden className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-amber-400/25 blur-3xl" />
          <div className="relative">
            <span className="eyebrow !border-amber-400/30 !bg-amber-400/10 !text-amber-300">For Investors</span>
            <h2 className="mx-auto max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">Help us build the next-generation AI development platform.</h2>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a href="mailto:invest@aleyo.ai" className="btn-gold">Schedule Meeting</a>
              <a href="/Aleyo-Pitch-Deck.pptx" download className="btn border border-white/20 text-white hover:bg-white/10">↓ Download Pitch Deck</a>
            </div>
          </div>
        </div>
      </section>
      <footer className="border-t border-slate-200 bg-white">
        <div className="wrap flex flex-col justify-between gap-10 py-14 md:flex-row">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-slate-500">AI-powered websites and apps — designed, built, and launched in minutes.</p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {cols.map(([t, links]) => (
              <div key={t} className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-600">{t}</p>
                {links.map(([l, h]) => <a key={l} href={h} className="block text-sm text-slate-600 transition hover:text-amber-600">{l}</a>)}
              </div>
            ))}
          </div>
        </div>
        <p className="border-t border-slate-100 py-6 text-center text-xs text-slate-400">© {new Date().getFullYear()} Aleyo. All rights reserved.</p>
      </footer>
    </>
  );
}