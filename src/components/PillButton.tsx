import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "gold";
type Size = "xs" | "sm" | "md" | "lg";

const sizeMap: Record<Size, string> = {
  xs: "px-3 py-[5px] text-[0.6rem]",
  sm: "px-4 py-[7px] text-[0.66rem]",
  md: "px-[22px] py-[10px] text-[0.72rem]",
  lg: "px-7 py-3 text-[0.78rem]",
};

const variantMap: Record<Variant, string> = {
  primary:
    "bg-p800 text-cream border border-p700 hover:bg-p700 hover:-translate-y-[1px] hover:shadow-[0_10px_30px_var(--p100)]",
  secondary:
    "bg-transparent text-g700 border border-[color:var(--bd-strong)] hover:text-cream hover:border-p400 hover:bg-p50",
  ghost:
    "bg-transparent text-p400 border border-transparent hover:bg-p50",
  danger:
    "bg-r50 text-r600 border border-r200 hover:bg-r200/40 hover:text-cream hover:border-r400",
  gold:
    "bg-a50 text-a600 border border-a100 hover:bg-a100/40 hover:text-cream",
};

export type PillButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  full?: boolean;
  children?: ReactNode;
};

export function PillButton({
  variant = "primary",
  size = "md",
  full,
  className = "",
  children,
  type = "button",
  ...rest
}: PillButtonProps) {
  return (
    <button
      type={type}
      className={[
        "inline-flex items-center justify-center gap-2 rounded-full font-medium uppercase tracking-[0.12em] transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60",
        sizeMap[size],
        variantMap[variant],
        full ? "w-full" : "",
        className,
      ].join(" ")}
      style={{ fontFamily: "var(--font-mono)", ...rest.style }}
      {...rest}
    >
      {children}
    </button>
  );
}
