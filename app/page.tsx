import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import { Problem, Solution, Product, Market, BusinessModel, Advantage, Roadmap, Team } from "../components/Sections";
import Waitlist from "../components/Waitlist";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-amber-200/40 blur-3xl" />
        <div className="absolute top-1/3 -right-40 h-[26rem] w-[26rem] rounded-full bg-rose-200/25 blur-3xl" />
        <div className="absolute bottom-0 -left-40 h-[26rem] w-[26rem] rounded-full bg-cyan-200/25 blur-3xl" />
      </div>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Product />
        <Market />
        <BusinessModel />
        <Advantage />
        <Roadmap />
        <Team />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}