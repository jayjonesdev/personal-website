import type { ImageMetadata } from 'astro';

const modules = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/work/**/*.{jpg,jpeg,png,webp,avif}',
  { eager: true }
);

/** Resolve a path relative to src/assets/work/. Fails the build if missing. */
export function workImage(path: string): ImageMetadata {
  const mod = modules[`/src/assets/work/${path}`];
  if (!mod) throw new Error(`Missing image: src/assets/work/${path}`);
  return mod.default;
}
