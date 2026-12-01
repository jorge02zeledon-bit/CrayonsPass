/** Decorative inline SVGs used around the site. */

export function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12 2l2.9 6.6 7.1.7-5.4 4.8 1.6 7.1L12 17.6 5.8 21.2l1.6-7.1L2 9.3l7.1-.7L12 2z" />
    </svg>
  );
}

export function Holly({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 40" className={className} aria-hidden="true">
      <path d="M4 22c6-14 20-16 28-8-10 2-14 10-12 20C12 34 6 30 4 22z" fill="#1f7a48" />
      <path d="M60 22c-6-14-20-16-28-8 10 2 14 10 12 20 8 0 14-4 16-12z" fill="#2f8a5a" />
      <circle cx="30" cy="30" r="4.5" fill="#d12a37" />
      <circle cx="36" cy="33" r="4.5" fill="#b3202b" />
      <circle cx="33" cy="25" r="4" fill="#e23a46" />
      <circle cx="31.5" cy="28.5" r="1.2" fill="#fff" opacity="0.7" />
      <circle cx="34.5" cy="23.5" r="1" fill="#fff" opacity="0.7" />
    </svg>
  );
}

export function Bauble({ className = "", color = "#d12a37" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 40 52" className={className} aria-hidden="true">
      <rect x="17" y="0" width="6" height="8" rx="1" fill="#e8b84a" />
      <rect x="14" y="6" width="12" height="5" rx="2" fill="#f4cf6f" />
      <circle cx="20" cy="31" r="19" fill={color} />
      <path d="M4 27c6-3 10 3 16 0s10-3 16 0" stroke="#fff" strokeWidth="2.2" fill="none" opacity="0.85" />
      <path d="M4 33c6-3 10 3 16 0s10-3 16 0" stroke="#ffe3a1" strokeWidth="2" fill="none" opacity="0.85" />
      <ellipse cx="13" cy="22" rx="4" ry="6" fill="#fff" opacity="0.28" />
    </svg>
  );
}

export function Tree({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 160" className={className} aria-hidden="true">
      <polygon points="60,6 92,58 28,58" fill="#1f7a48" />
      <polygon points="60,36 102,100 18,100" fill="#2f8a5a" />
      <polygon points="60,70 112,142 8,142" fill="#1f7a48" />
      <rect x="52" y="140" width="16" height="16" rx="2" fill="#7a4a21" />
      <path d="M60 0l3.5 7.5 8.3.9-6.2 5.6 1.8 8.2L60 18l-7.4 4.2 1.8-8.2L48.2 8.4l8.3-.9L60 0z" fill="#f4cf6f" />
      <circle cx="48" cy="50" r="4" fill="#d12a37" />
      <circle cx="72" cy="80" r="4" fill="#f4cf6f" />
      <circle cx="40" cy="92" r="4" fill="#60a5fa" />
      <circle cx="80" cy="118" r="4" fill="#d12a37" />
      <circle cx="56" cy="124" r="4" fill="#f4cf6f" />
      <circle cx="30" cy="130" r="4" fill="#60a5fa" />
      <path d="M36 56c12 10 32 12 52 10" stroke="#ffe3a1" strokeWidth="2" fill="none" opacity="0.9" />
      <path d="M24 96c16 12 48 14 76 8" stroke="#ffe3a1" strokeWidth="2" fill="none" opacity="0.9" />
    </svg>
  );
}

export function Candy({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 80" className={className} aria-hidden="true">
      <path d="M12 76V26a10 10 0 0 1 20 0v4" stroke="#fff" strokeWidth="10" fill="none" strokeLinecap="round" />
      <path d="M12 76V26a10 10 0 0 1 20 0v4" stroke="#d12a37" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray="7 7" />
    </svg>
  );
}

export function Gift({ className = "", color = "#b3202b" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="6" y="26" width="52" height="34" rx="4" fill={color} />
      <rect x="4" y="18" width="56" height="12" rx="3" fill={color} opacity="0.85" />
      <rect x="27" y="18" width="10" height="42" fill="#f4cf6f" />
      <path d="M32 18c-8-2-16-10-10-14s10 6 10 14zm0 0c8-2 16-10 10-14s-10 6-10 14z" fill="#f4cf6f" />
    </svg>
  );
}
