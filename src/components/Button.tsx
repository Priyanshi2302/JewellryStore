import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: ButtonVariant;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-ink text-porcelain hover:bg-garnet",
  secondary: "border border-ink/30 bg-porcelain/80 text-ink hover:border-gold hover:bg-champagne/30",
  ghost: "text-ink hover:bg-linen/70",
};

export function Button({ children, className = "", variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={`focus-ring inline-flex min-h-11 items-center justify-center rounded-none px-6 py-3 text-sm font-semibold uppercase tracking-label transition duration-300 disabled:cursor-not-allowed disabled:opacity-50 ${variantClasses[variant]} ${className}`}
      type="button"
      {...props}
    >
      {children}
    </button>
  );
}
