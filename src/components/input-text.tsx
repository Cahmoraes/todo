import { cva, cx, type VariantProps } from 'class-variance-authority'
import type React from 'react'

import { textVariants } from './text'

export const inputTextVariants = cva(
  'border-b border-solid border-pink-base focus:border-pink-base bg-transparent outline-none',
  {
    variants: {
      size: {
        md: 'pb-2 px-2',
      },
      disabled: {
        true: 'pointer-events-none',
      },
    },
    defaultVariants: {
      size: 'md',
      disabled: false,
    },
  },
)

export interface InputTextProps
  extends Omit<React.ComponentProps<'input'>, 'size' | 'disabled'>,
    VariantProps<typeof inputTextVariants> {}

export function InputText({
  size,
  disabled,
  className,
  ...props
}: InputTextProps) {
  return (
    <input
      className={cx(
        inputTextVariants({ size, disabled }),
        textVariants(),
        className,
      )}
      {...props}
    />
  )
}
