const ICONS: Record<string, string> = {
  search: 'M11 4a7 7 0 1 0 4.6 12.3l3.6 3.6 1.4-1.4-3.6-3.6A7 7 0 0 0 11 4Zm0 2a5 5 0 1 1 0 10A5 5 0 0 1 11 6Z',
  bell: 'M12 2a6 6 0 0 0-6 6v3.5L4 14h16l-2-2.5V8a6 6 0 0 0-6-6Zm-2 16a2 2 0 1 0 4 0h-4Z',
  arrowR: 'M5 12h13m0 0-5-5m5 5-5 5',
  arrowL: 'M19 12H6m0 0 5 5m-5-5 5-5',
  arrowUp: 'M12 5v14m0-14-5 5m5-5 5 5',
  arrowDown: 'M12 19V5m0 14-5-5m5 5 5-5',
  plus: 'M12 5v14M5 12h14',
  check: 'M4 12l5 5L20 6',
  x: 'M6 6l12 12M18 6L6 18',
  filter: 'M3 5h18M6 12h12M10 19h4',
  spark: 'M12 3v5M12 16v5M3 12h5M16 12h5M5.6 5.6l3.5 3.5M14.9 14.9l3.5 3.5M5.6 18.4l3.5-3.5M14.9 9.1l3.5-3.5',
  chat: 'M4 5h16v11H8l-4 4V5z',
  qr: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM18 14h3v3h-3zM14 18h3v3h-3zM18 18h3v3h-3z',
  lock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1',
  link: 'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1',
  globe: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zm0 0c2.5-3 4-7 4-10s-1.5-7-4-10c-2.5 3-4 7-4 10s1.5 7 4 10zM2 12h20',
  doc: 'M6 3h9l4 4v14H6zM14 3v5h5',
  shield: 'M12 3l8 3v5c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-3z',
  leaf: 'M5 19c4-12 9-14 16-14-1 12-7 17-15 17l-1-3z M5 19c0-5 3-10 8-12',
  pkg: 'M3 7l9-4 9 4v10l-9 4-9-4V7zM3 7l9 4m0 0l9-4m-9 4v10',
  factory: 'M3 21V11l5 3V11l5 3V11l5 3v7H3zM3 21h18M7 17h2M11 17h2M15 17h2',
  truck: 'M3 7h11v10H3zM14 11h4l3 3v3h-7zM7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  recycle: 'M7 17l-3-1 1-3M17 7l3 1-1 3M14 5l-2-3-2 3M5 17l2-3 4 1M19 17l-2-3-4 1M10 19l2 3 2-3',
  alert: 'M12 3l10 18H2L12 3zM12 10v5M12 18.5v.5',
  home: 'M3 12l9-9 9 9M5 10v10h14V10',
  more: 'M5 12a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM12 12a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM19 12a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  chevronR: 'M9 6l6 6-6 6',
  chevronD: 'M6 9l6 6 6-6',
  copy: 'M8 8h11v13H8zM8 8V5h8l3 3M5 16V3h11',
  download: 'M12 4v12m0 0l-5-5m5 5l5-5M4 21h16',
  signature: 'M3 18c4-2 6-8 9-8s4 6 9 4M3 21h18',
  refresh: 'M4 12a8 8 0 0 1 14-5l3 3M3 9V4m18 11a8 8 0 0 1-14 5l-3-3m18-2v5',
  settings: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M19.4 15a1.6 1.6 0 0 0 .3 1.7l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.7-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.7.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.7 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.7.3 1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.7-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.7 1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z',
  card: 'M3 6h18v12H3zM3 10h18',
  bolt: 'M13 2L3 14h7l-1 8 10-12h-7l1-8z',
  team: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M16 21v-2a4 4 0 0 0-2-3.5M22 21v-1a4 4 0 0 0-3-3.8',
  inbox: 'M3 13l3-9h12l3 9M3 13v7h18v-7M3 13h5l1 3h6l1-3h5',
  graph: 'M3 3v18h18M7 14l3-3 3 3 5-7',
  menu: 'M4 6h16M4 12h16M4 18h16',
  lightning: 'M13 2L3 14h7l-1 8 10-12h-7l1-8z',
};

interface IconProps {
  name: string;
  size?: number;
  stroke?: string;
  strokeWidth?: number;
  fill?: string;
  className?: string;
  style?: React.CSSProperties;
}

export default function Icon({
  name,
  size = 16,
  stroke = 'currentColor',
  strokeWidth = 1.5,
  fill = 'none',
  className,
  style,
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
    >
      <path d={ICONS[name] || ICONS.more} />
    </svg>
  );
}
