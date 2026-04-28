interface BrandMarkProps {
  size?: number;
  color?: string;
  mono?: boolean;
}

export default function BrandMark({ size = 20, color, mono = false }: BrandMarkProps) {
  const ink = color || 'var(--ink)';
  const gold = mono ? ink : '#D4A017';
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden>
      <circle cx="16" cy="16" r="14" stroke={ink} strokeWidth="1.6" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <line
          key={a}
          x1="16" y1="3.4" x2="16" y2="6.4"
          stroke={ink} strokeWidth="1.6" strokeLinecap="round"
          transform={`rotate(${a} 16 16)`}
        />
      ))}
      <circle cx="16" cy="16" r="7.2" stroke={ink} strokeWidth="1.6" />
      <circle cx="16" cy="16" r="3.2" fill={gold} />
      <circle cx="23.6" cy="8.4" r="1.4" fill={gold} />
    </svg>
  );
}
