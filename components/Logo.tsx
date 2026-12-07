import Link from "next/link";

type LogoProps = {
  href?: string;
  className?: string;
  showWordmark?: boolean;
};

export default function Logo({
  href = "/",
  className = "",
  showWordmark = true,
}: LogoProps) {
  return (
    <Link
      href={href}
      aria-label="Aleyo home"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span className="relative inline-flex h-11 w-[4.25rem] shrink-0 items-center justify-center transition-transform duration-300 group-hover:-translate-y-0.5">
        <svg
          viewBox="0 0 112 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full overflow-visible"
          role="img"
          aria-label="Aleyo winged robot logo"
        >
          <defs>
            <linearGradient id="aleyo-wing" x1="10" y1="18" x2="102" y2="58" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FDE68A" />
              <stop offset="0.48" stopColor="#F59E0B" />
              <stop offset="1" stopColor="#C2410C" />
            </linearGradient>
            <linearGradient id="aleyo-shell" x1="38" y1="8" x2="76" y2="64" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#CBD5E1" />
            </linearGradient>
            <linearGradient id="aleyo-gold" x1="43" y1="42" x2="70" y2="67" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FCD34D" />
              <stop offset="1" stopColor="#EA580C" />
            </linearGradient>
            <linearGradient id="aleyo-screen" x1="43" y1="20" x2="70" y2="42" gradientUnits="userSpaceOnUse">
              <stop stopColor="#334155" />
              <stop offset="1" stopColor="#0F172A" />
            </linearGradient>
          </defs>

          {/* Left and right aerodynamic wings */}
          <path d="M43 31C31 25 19 21 4 21C8 32 17 38 32 38H43L48 44C33 42 19 43 9 47C18 56 31 57 47 52L52 47L56 42L49 32L43 31Z" fill="url(#aleyo-wing)" stroke="#B45309" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M69 31C81 25 93 21 108 21C104 32 95 38 80 38H69L64 44C79 42 93 43 103 47C94 56 81 57 65 52L60 47L56 42L63 32L69 31Z" fill="url(#aleyo-wing)" stroke="#B45309" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M9 47C21 46 32 47 44 51" stroke="#FDE68A" strokeWidth="1.5" strokeLinecap="round" opacity="0.9" />
          <path d="M103 47C91 46 80 47 68 51" stroke="#FDE68A" strokeWidth="1.5" strokeLinecap="round" opacity="0.9" />

          {/* Antenna */}
          <path d="M56 10V15" stroke="#B45309" strokeWidth="3" strokeLinecap="round" />
          <circle cx="56" cy="7" r="4.5" fill="#FBBF24" stroke="#D97706" strokeWidth="1.5" />
          <circle cx="54.5" cy="5.5" r="1.2" fill="#FFF7D6" />

          {/* Ear modules */}
          <rect x="32" y="27" width="8" height="19" rx="4" fill="url(#aleyo-gold)" stroke="#B45309" strokeWidth="1.2" />
          <rect x="72" y="27" width="8" height="19" rx="4" fill="url(#aleyo-gold)" stroke="#B45309" strokeWidth="1.2" />

          {/* Robot head and face */}
          <rect x="36" y="13" width="40" height="37" rx="13" fill="url(#aleyo-shell)" stroke="#94A3B8" strokeWidth="1.2" />
          <rect x="40" y="20" width="32" height="22" rx="8" fill="url(#aleyo-screen)" />
          <path d="M47 31C48.5 27.5 52.5 27.5 54 31" stroke="#FCD34D" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M58 31C59.5 27.5 63.5 27.5 65 31" stroke="#FCD34D" strokeWidth="2.5" strokeLinecap="round" />

          {/* Compact body with A badge */}
          <path d="M44 47C47 44 65 44 68 47L71 59C62 67 50 67 41 59L44 47Z" fill="url(#aleyo-shell)" stroke="#94A3B8" strokeWidth="1.2" />
          <circle cx="56" cy="55" r="7.5" fill="url(#aleyo-gold)" stroke="#B45309" strokeWidth="1" />
          <path d="M52.5 58L56 51.5L59.5 58M54 55.5H58" stroke="white" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>

      {showWordmark && (
        <span className="text-[1.35rem] font-bold leading-none tracking-tight text-slate-900">
          Aleyo
          <span className="ml-0.5 inline-block h-1.5 w-1.5 -translate-y-1.5 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 align-middle" />
        </span>
      )}
    </Link>
  );
}
