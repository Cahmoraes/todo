import { cva, type VariantProps } from 'class-variance-authority'
import React from 'react'

export const textVariants = cva('font-sans text-gray-400', {
  variants: {
    variant: {
      'body-sm-bold': 'text-sm leading-5',
      'body-md': 'text-base leading-6 font-regular',
      'body-md-bold': 'text-base leading-6 font-semibold',
    },
  },
  defaultVariants: {
    variant: 'body-md',
  },
})

export interface TextProps extends VariantProps<typeof textVariants> {
  as?: keyof React.JSX.IntrinsicElements
  className?: string
  children: React.ReactNode
}

export function Text({
  as = 'span',
  variant,
  className,
  children,
  ...props
}: TextProps) {
  return React.createElement(
    as,
    {
      className: textVariants({
        variant,
        className,
      }),
      ...props,
    },
    children,
  )
}
