import styles from './Panel.module.css';

interface PanelProps {
  children: React.ReactNode;
  className?: string;
  width?: number | string;
  height?: number | string;
  color: string;
  radius?: string;
}

export function Panel({
  children,
  className = '',
  width,
  height,
  color,
  radius = '3',
}: PanelProps) {
  return (
    <div
      className={`${styles.panel} ${className}`}
      style={
        {
          '--color-bg': `var(--color-${color})`,
          '--radius': `var(--radius-${radius})`,
          width,
          height,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
