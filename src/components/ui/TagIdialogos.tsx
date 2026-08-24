import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/utilities/ui'

const tagVariants = cva(
  'inline-flex items-center gap-2 px-3 py-1 rounded text-xs font-medium uppercase tracking-wide',
  {
    variants: {
      color: {
        rouge: 'bg-idialogos-rouge text-white',
        vert: 'bg-idialogos-vert text-white',
        bleu: 'bg-idialogos-bleu text-white',
        gris: 'bg-idialogos-gris text-white',
      },
      variant: {
        solid: '',
        outline: 'border-2 bg-transparent',
      },
    },
    compoundVariants: [
      {
        variant: 'outline',
        color: 'rouge',
        className: 'border-idialogos-rouge text-idialogos-rouge',
      },
      {
        variant: 'outline',
        color: 'vert',
        className: 'border-idialogos-vert text-idialogos-vert',
      },
      {
        variant: 'outline',
        color: 'bleu',
        className: 'border-idialogos-bleu text-idialogos-bleu',
      },
    ],
    defaultVariants: {
      color: 'rouge',
      variant: 'solid',
    },
  },
)

export interface TagProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof tagVariants> {}

const TagIdialogos = React.forwardRef<HTMLDivElement, TagProps>(
  ({ className, color, variant, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(tagVariants({ color, variant, className }))}
      {...props}
    />
  ),
)
TagIdialogos.displayName = 'TagIdialogos'

export { TagIdialogos, tagVariants }
