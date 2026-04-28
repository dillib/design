interface MonoProps {
  children: React.ReactNode;
  as?: keyof React.JSX.IntrinsicElements;
  style?: React.CSSProperties;
  className?: string;
}

export default function Mono({ children, as: Tag = 'span', style, className }: MonoProps) {
  return (
    <Tag className={`mono ${className || ''}`} style={style}>
      {children}
    </Tag>
  );
}
