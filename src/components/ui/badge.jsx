import * as React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2',
  {
    variants: {
      variant: {
        default:
          'border border-[rgba(229,142,38,0.32)] bg-[rgba(229,142,38,0.1)] text-[#fbbf24] backdrop-blur-sm shadow-[0_0_12px_rgba(229,142,38,0.15)]',
        secondary:
          'border border-white/10 bg-white/5 text-gray-200',
        outline:
          'border border-[rgba(229,142,38,0.3)] text-[#fbbf24]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

function Badge({ className, variant, ...props }) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
