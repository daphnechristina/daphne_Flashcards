import { tv, type VariantProps } from 'tailwind-variants'

export const card = tv({
  base: 'bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow',
  variants: {
    size: {
      sm: 'p-4',
      md: 'p-6',
      lg: 'p-8',
    },
    variant: {
      default: 'bg-white border-gray-200',
      elevated: 'bg-white border-gray-200 shadow-lg',
      outlined: 'bg-white border-2 border-gray-300',
    },
  },
  defaultVariants: {
    size: 'md',
    variant: 'default',
  },
})

export type CardVariants = VariantProps<typeof card>