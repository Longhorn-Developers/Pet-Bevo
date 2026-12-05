import { cn } from '@/lib/cn';

interface PanelProps {
  children: React.ReactNode;
  className?: string;
  width?: number | string;
  height?: number | string;
  radius?: string;
}

export function Panel({
  children,
  className = '',
  width,
  height,
}: PanelProps) {
  return (
    <div
      className={cn(
        className,
        'gap-3 p-4 transition-colors duration-500 rounded-3xl',
      )}
      style={{ width, height }}
    >
      {children}
    </div>
  );
}
