// Compose class names: clsx for conditionals, tailwind-merge so a later class wins over an earlier
// conflicting one. tailwind-merge is told about the project's own theme tokens and variants;
// otherwise it can't tell that e.g. `rounded-big` and `rounded-small` conflict.
import { clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      color: [
        'green-900',
        'green-800',
        'green-700',
        'green-600',
        'green-100',
        'leaf',
        'orange',
        'soft',
        'text',
        'muted',
        'border',
        'bg',
        'line',
        'studio',
      ],
      radius: ['big', 'std', 'small'],
      shadow: ['card'],
      font: ['head', 'body', 'display', 'letter'],
      ease: ['site', 'spring', 'carousel', 'glide', 'out-soft'],
      container: ['site'],
    },
  },
});

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
