import { cn } from "@/lib/cn";

interface ButtonProps {
  children: React.ReactNode;
  className?: string;
  width: number;
  height: number;
  onClick?: () => void;
}

interface RectangularButtonProps {
  children: React.ReactNode;
  className?: string;
  width?: number;
  height?: number;
  onClick?: () => void;
}

interface SquareButtonProps {
  children: React.ReactNode;
  className?: string;
  size?: number;
  onClick?: () => void;
}

// rounded not included in className because it affects both the top and bottom divs
export function Button({
  children,
  className = "",
  width,
  height,
  onClick,
}: ButtonProps) {
  return (
    <button
      className={`group relative cursor-pointer`}
      onClick={onClick}
      style={{ width, height }}
    >
      <div
        className={cn(
          className,
          "w-[calc(100%-5px)] h-[calc(100%-7.2px)] top-0 left-0 z-10",
          "absolute flex items-center justify-center",
          "text-2xl rounded-2xl border-4 border-brown3",
          "transition-all duration-200",
          "group-active:top-[7.2px] group-active:left-[5px] group-active:bg-brown3 group-active:text-cream1",
        )}
      >
        {children}
      </div>
      <div
        className={`absolute w-[calc(100%-5px)] h-[calc(100%-7.2px)] bottom-0 right-0 z-0 bg-brown3 rounded-2xl`}
      ></div>
    </button>
  );
}

export function RectangularButton({
  children,
  className = "",
  width = 216,
  height = 66,
  onClick,
}: RectangularButtonProps) {
  return (
    <Button
      className={className}
      width={width}
      height={height}
      onClick={onClick}
    >
      {children}
    </Button>
  );
}

export function SquareButton({
  children,
  className = "",
  size = 72,
  onClick,
}: SquareButtonProps) {
  return (
    <Button className={className} width={size} height={size} onClick={onClick}>
      {children}
    </Button>
  );
}
