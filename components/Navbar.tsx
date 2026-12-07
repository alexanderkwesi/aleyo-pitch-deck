"use client";
import { useEffect, useState } from "react";
import Logo from "./Logo";

const links = ["Problem", "Solution", "Product", "Market", "Roadmap", "Team"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 12);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <header className="sticky top-0 z-50 px-4 pt-3">
      <nav className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-5 py-2.5 transition-all duration-300 ${scrolled || open ? "border-slate-200 bg-white/85 shadow-lg shadow-slate-200/50 backdrop-blur-xl" : "border-transparent"}`}>
        <Logo />
        <ul className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <li key={l}><a href={`#${l.toLowerCase()}`} className="text-sm font-medium text-slate-600 transition-colors hover:text-amber-600">{l}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href="#waitlist" className="btn-dark !px-5 !py-2.5">Join Waitlist</a>
          <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 md:hidden">
            <span className="text-lg leading-none">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </nav>
      {open && (
        <ul className="mx-auto mt-2 max-w-6xl rounded-3xl border border-slate-200 bg-white/95 p-3 shadow-xl backdrop-blur-xl md:hidden">
          {links.map((l) => (
            <li key={l}><a onClick={() => setOpen(false)} href={`#${l.toLowerCase()}`} className="block rounded-2xl px-4 py-3 text-base font-medium text-slate-700 hover:bg-amber-50">{l}</a></li>
          ))}
        </ul>
      )}
    </header>
  );
}