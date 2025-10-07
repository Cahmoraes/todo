import { cva, cx, type VariantProps } from 'class-variance-authority'
import type React from 'react'

import { Skeleton } from './skelleton'
import { Text } from './text'

export const badgeVariants = cva(
  'inline-flex items-center justify-center rounded-full',
  {
    variants: {
      variant: {
        none: '',
        primary: 'bg-green-light',
        secondary: 'bg-pink-light',
      },
      size: {
        sm: 'py-0.5 px-2',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'sm',
    },
  },
)

export const badgeTextVariants = cva('', {
  variants: {
    variant: {
      none: '',
      primary: 'text-green-dark',
      secondary: 'text-pink-dark',
    },
    size: {
      sm: 'py-0.5 px-2',
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'sm',
  },
})

export const badgeSkeletonVariants = cva('', {
  variants: {
    size: {
      sm: 'w-8 h-8',
    },
  },
  defaultVariants: {
    size: 'sm',
  },
})

export interface BadgeProps
  extends React.ComponentProps<'div'>,
    VariantProps<typeof badgeVariants>,
    VariantProps<typeof badgeTextVariants> {
  loading?: boolean
}

export function Badge({
  variant,
  size,
  className,
  children,
  loading,

  ...props
}: BadgeProps) {
  if (loading)
    return (
      <Skeleton
        rounded="full"
        className={cx(
          badgeVariants({ variant: 'none' }),
          badgeSkeletonVariants({ size }),
          className,
        )}
      />
    )
  return (
    <div className={badgeVariants({ variant, size, className })} {...props}>
      <Text className={badgeTextVariants({ variant })}>{children}</Text>
    </div>
  )
}
