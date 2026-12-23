export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="inline-flex items-center gap-3 group">
      <svg
        viewBox="0 0 64 64"
        className={`${compact ? 'h-9 w-9' : 'h-11 w-11'} shrink-0 transition-transform duration-300 group-hover:scale-105`}
        fill="none"
      >
        <defs>
          <linearGradient id="paintLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D97706" />
            <stop offset="50%" stopColor="#E11D48" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>
        <rect x="4" y="4" width="56" height="56" rx="16" fill="url(#paintLogoGrad)" />
        <rect x="16" y="16" width="26" height="12" rx="4" fill="#FFFFFF" />
        <path
          d="M42 22H46C47.6569 22 49 23.3431 49 25V28C49 29.6569 47.6569 31 46 31H34C32.3431 31 31 32.3431 31 34V40"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <rect x="27" y="40" width="8" height="11" rx="3" fill="#FFFFFF" />
      </svg>

      <div className="flex flex-col">
        <span className="font-display text-sm font-extrabold tracking-wider text-white sm:text-base leading-none">
          COR &amp; TRAÇO
        </span>
        <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-400">
          Pintura &amp; Acabamentos
        </span>
      </div>
    </div>
  );
}
