export default function Logo({ size = 40 }) {
  return (
    <svg className="logo" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id="logoGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--accent)" />
          <stop offset="1" stopColor="var(--accent-2)" />
        </linearGradient>
      </defs>
      <polygon
        points="24,5 41,14.5 41,33.5 24,43 7,33.5 7,14.5"
        fill="none"
        stroke="url(#logoGradient)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <text x="24" y="30" textAnchor="middle" fontSize="15" fontWeight="800" fill="currentColor" fontFamily="Bricolage Grotesque, Arial, sans-serif">
        SR
      </text>
    </svg>
  );
}
