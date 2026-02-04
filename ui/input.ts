import { tv, type VariantProps } from 'tailwind-variants'

export const input = tv({
  base: 'w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg font-fredoka text-gray-900 placeholder-gray-400 transition-all focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent',
  variants: {
    error: {
      true: 'border-red-500 focus:ring-red-500',
      false: 'border-gray-300 focus:ring-pink-500',
    },
  },
  defaultVariants: {
    error: false,
  },
})

export type InputVariants = VariantProps<typeof input>