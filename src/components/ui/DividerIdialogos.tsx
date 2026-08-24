import * as React from 'react'
import { cn } from '@/utilities/ui'

const DividerIdialogos = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    variant?: 'thin' | 'medium' | 'thick'
    color?: 'noir' | 'border'
    orientation?: 'horizontal' | 'vertical'
  }
>(({ className, variant = 'medium', color = 'noir', orientation = 'horizontal', ...props }, ref) => {
  const thicknessMap = {
    thin: 'border-t-0.5',
    medium: 'border-t-2',
    thick: 'border-t-4',
  }

  const colorMap = {
    noir: 'border-idialogos-noir',
    border: 'border-idialogos-border',
  }

  return (
    <div
      ref={ref}
      className={cn(
        orientation === 'horizontal'
          ? `w-full ${thicknessMap[variant]} ${colorMap[color]}`
          : `h-full ${thicknessMap[variant]} ${colorMap[color]}`,
        className,
      )}
      {...props}
    />
  )
})
DividerIdialogos.displayName = 'DividerIdialogos'

export { DividerIdialogos }
