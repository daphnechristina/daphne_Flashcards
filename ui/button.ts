import { tv, type VariantProps } from 'tailwind-variants'

export const button = tv({
  base: 'px-4 py-2 rounded-lg font-medium font-fredoka transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed',
  variants: {
    variant: {
      primary: 'bg-pink-600 text-white hover:bg-pink-700 active:bg-pink-800 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2',
      secondary: 'bg-gray-300 text-gray-900 hover:bg-gray-400 active:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2',
      disabled: 'bg-gray-200 text-gray-400 cursor-not-allowed',
    },
    size: {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-base',
      lg: 'px-6 py-3 text-lg font-bold',
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
})

export type ButtonVariants = VariantProps<typeof button>