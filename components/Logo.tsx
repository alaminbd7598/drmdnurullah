/** Emblem: an eight-point star (two interlaced squares) framing "نور الله" in Arabic calligraphy. */
export default function Logo({ size = 56 }: { size?: number }) {
  return (
    <svg className="logo" width={size} height={size} viewBox="0 0 100 100" aria-hidden>
      <defs>
        <linearGradient id="lg-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3e2b6" />
          <stop offset=".55" stopColor="#d4b06a" />
          <stop offset="1" stopColor="#b08a42" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#lg-gold)" strokeWidth="2.2" strokeLinejoin="round">
        <rect x="16" y="16" width="68" height="68" />
        <rect x="16" y="16" width="68" height="68" transform="rotate(45 50 50)" />
      </g>
      <g fill="none" stroke="url(#lg-gold)" strokeWidth=".8" opacity=".55">
        <rect x="21" y="21" width="58" height="58" />
        <rect x="21" y="21" width="58" height="58" transform="rotate(45 50 50)" />
      </g>
      <text x="50" y="60" textAnchor="middle" fill="url(#lg-gold)" fontFamily="Amiri, serif" fontWeight="700" fontSize="27" direction="rtl">نور الله</text>
    </svg>
  );
}
