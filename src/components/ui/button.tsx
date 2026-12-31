import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "line";
type ButtonSize = "md" | "lg" | "sm";

type CommonProps = {
  children: React.ReactNode;
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: boolean;
};

const styles: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-white shadow-[0_8px_18px_rgba(16,20,95,0.18)] hover:bg-brand-deep hover:shadow-[0_10px_22px_rgba(16,20,95,0.22)]",
  secondary:
    "bg-white text-ink border border-line-strong hover:border-brand/35 hover:bg-brand-soft",
  ghost: "bg-transparent text-ink-muted hover:text-ink",
  line: "bg-transparent text-brand-bright hover:text-ink",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[15px]",
};

function content(children: React.ReactNode, arrow?: boolean) {
  return (
    <>
      <span>{children}</span>
      {arrow ? (
        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      ) : null}
    </>
  );
}

export function ButtonLink({
  href,
  children,
  className,
  variant = "primary",
  size = "md",
  arrow = false,
}: CommonProps & { href: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-md font-medium tracking-tight transition-all duration-300",
        styles[variant],
        sizes[size],
        className,
      )}
    >
      {content(children, arrow)}
    </Link>
  );
}

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  arrow = false,
  type = "button",
  disabled,
}: CommonProps & {
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-md font-medium tracking-tight transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60",
        styles[variant],
        sizes[size],
        className,
      )}
    >
      {content(children, arrow)}
    </button>
  );
}
