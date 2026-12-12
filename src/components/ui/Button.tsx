import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost";

const base =
  "group relative inline-flex min-h-12 items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 text-sm font-semibold tracking-wide transition-[color,background-color,border-color,box-shadow,transform] duration-300 ease-cine active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-lime text-ink hover:shadow-[0_0_0_6px_rgb(184_255_101/0.15),0_18px_50px_-12px_rgb(184_255_101/0.55)]",
  outline: "border border-line-strong text-fg hover:border-lime hover:text-lime",
  ghost: "text-fg hover:text-lime",
};

export function buttonClasses(variant: Variant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

interface ButtonLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
}

export function ButtonLink({ variant = "primary", className, children, ...props }: ButtonLinkProps) {
  return (
    <a className={buttonClasses(variant, className)} {...props}>
      {children}
    </a>
  );
}
