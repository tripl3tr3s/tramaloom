/** How many thread hues the palette has (--thread-1 to --thread-5 in semantic.css). */
export const THREAD_COUNT = 5;

/**
 * A layer's thread color, by its position in the stack, cycling through the palette.
 * Use it as the --thread custom property, which the thread-stripe class reads.
 */
export function threadColor(index: number): string {
  const i = Number.isInteger(index) && index >= 0 ? index % THREAD_COUNT : 0;
  return `var(--thread-${i + 1})`;
}
