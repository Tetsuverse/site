'use client';

import { motion, type HTMLMotionProps } from 'motion/react';
import { Loader2 } from 'lucide-react';
import React from 'react';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  accentColor?: string;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  accentColor,
  className = '',
  disabled,
  style,
  ...props
}: ButtonProps) {
  const sizeClasses = {
    sm: 'px-4 py-1.5 text-xs',
    md: 'px-6 py-2.5 text-sm',
    lg: 'px-8 py-3.5 text-base',
  };

  const variantClasses = {
    primary:
      'bg-[var(--btn-accent,var(--color-accent))] text-bg font-bold hover:brightness-110 shadow-[0_0_20px_rgba(255,94,26,0.2)]',
    secondary:
      'bg-surface-elevated text-text border border-border hover:border-border-hover hover:tetsu-bg-[#222836]',
    ghost:
      'bg-transparent text-muted hover:text-text hover:bg-white/5',
  };

  const customStyle = accentColor
    ? ({ ...style, '--btn-accent': accentColor } as React.CSSProperties)
    : style;

  return (
    <motion.button
      whileHover={{ scale: disabled || isLoading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || isLoading ? 1 : 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      disabled={disabled || isLoading}
      style={customStyle}
      className={`chamfer relative inline-flex items-center justify-center gap-2 font-display uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {isLoading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </motion.button>
  );
}
