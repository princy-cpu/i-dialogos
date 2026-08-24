import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/utilities/ui'

const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap rounded text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'bg-idialogos-bleu text-white hover:bg-idialogos-noir focus-visible:ring-idialogos-bleu',
        secondary:
          'border border-idialogos-rouge text-idialogos-rouge bg-transparent hover:bg-idialogos-rouge hover:text-white',
        danger: 'bg-idialogos-rouge text-white hover:bg-idialogos-noir',
        outline:
          'border border-idialogos-border text-idialogos-noir hover:bg-idialogos-beige',
        ghost: 'text-idialogos-noir hover:bg-idialogos-beige',
        link: 'text-idialogos-bleu underline-offset-4 hover:underline',
      },
      size: {
        sm: 'h-8 px-3 text-xs',
        md: 'h-10 px-4 text-sm',
        lg: 'h-12 px-6 text-base',
      },
      uppercase: {
        true: 'uppercase tracking-wide',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      uppercase: true,
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const ButtonIdialogos = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, uppercase, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, uppercase, className }))}
        ref={ref}
        {...props}
      />
    )
  },
)
ButtonIdialogos.displayName = 'ButtonIdialogos'

export { ButtonIdialogos, buttonVariants }
