import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'bg-gradient-to-r from-[#e58e26] to-[#f59e0b] text-black font-bold uppercase tracking-wider hover:from-[#f59e0b] hover:to-[#fbbf24] shadow-[0_4px_20px_rgba(229,142,38,0.35)] hover:shadow-[0_8px_28px_rgba(245,158,11,0.5)] active:scale-[0.98]',
        outline:
          'border border-[rgba(229,142,38,0.3)] bg-[rgba(20,22,30,0.6)] text-[#fbbf24] hover:bg-[rgba(229,142,38,0.15)] hover:border-[#f59e0b] hover:text-white uppercase tracking-wider backdrop-blur-sm',
        ghost:
          'hover:bg-[rgba(229,142,38,0.1)] text-[#fbbf24] hover:text-white',
        link:
          'text-[#fbbf24] underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-11 px-6 py-2',
        sm: 'h-9 rounded-md px-3 text-xs',
        lg: 'h-12 rounded-lg px-8 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : 'button';
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  );
});
Button.displayName = 'Button';

export { Button, buttonVariants };
