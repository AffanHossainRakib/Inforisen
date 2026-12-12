import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "outline" | "text";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  // Figma Button-DarkMode / hero tab: #F7F2F2 text (panel-light token);
  // outline falls back to ink text in the light theme.
  primary: "btn-linear-gradient btn-noise text-panel-light hover:text-panel-light",
  outline: "btn-gradient-outline btn-noise text-panel-light light:text-foreground",
  text: "border border-transparent text-foreground hover:text-primary-light",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-14 px-6 text-base",
  lg: "h-14 px-8 text-base",
};

type BaseProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type ButtonLinkProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

export function Button(props: ButtonLinkProps | ButtonProps) {
  const { variant = "primary", size = "md", className = "", children, ...rest } = props;
  const classes = `inline-flex items-center justify-center rounded-xl font-semibold whitespace-nowrap transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;
  // Inner span sits above the .btn-noise::after speckle overlay.
  const content = <span className="relative z-10 inline-flex items-center gap-2">{children}</span>;

  if ("href" in props && props.href !== undefined) {
    return (
      <a {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)} className={classes}>
      {content}
    </button>
  );
}
