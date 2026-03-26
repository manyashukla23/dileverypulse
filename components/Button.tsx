import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
};

function baseClasses(variant: ButtonVariant = 'primary', size: ButtonSize = 'md') {
  const root =
    'relative inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 focus-visible:ring-sky-500/70 disabled:opacity-60 disabled:cursor-not-allowed';

  const variants: Record<ButtonVariant, string> = {
    primary:
      'px-5 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-blue-600 via-sky-500 to-blue-600 ring-1 ring-blue-300/25 shadow-[0_18px_60px_rgba(0,0,0,.55)] before:pointer-events-none before:absolute before:inset-0 before:rounded-full before:bg-gradient-to-r before:from-white/22 before:via-transparent before:to-white/10 before:opacity-40 before:blur-[0.5px] after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:shadow-[0_0_0_1px_rgba(59,130,246,.25),0_0_44px_rgba(59,130,246,.18)] hover:after:shadow-[0_0_0_1px_rgba(59,130,246,.35),0_0_60px_rgba(59,130,246,.26)] transition',
    secondary:
      'inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium bg-white/5 text-white/85 border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,.06)] hover:border-blue-300/20 hover:bg-white/7 transition',
    ghost: 'bg-transparent hover:bg-slate-800/50 text-slate-300 px-2 py-1 rounded-full',
  };

  const sizes: Record<ButtonSize, string> = {
    sm: 'text-xs px-3 py-1.5',
    md: '',
  };

  return [root, variants[variant], sizes[size]].join(' ');
}

export function Button({
  className,
  variant,
  size,
  iconLeft,
  iconRight,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${baseClasses(variant, size)} ${className ?? ''}`.trim()}
      {...props}
    >
      {iconLeft && (
        <span className="relative z-10 flex h-4 w-4 items-center justify-center">
          {iconLeft}
        </span>
      )}
      <span className="relative z-10">{children}</span>
      {iconRight && (
        <span className="relative z-10 flex h-4 w-4 items-center justify-center">
          {iconRight}
        </span>
      )}
    </button>
  );
}

