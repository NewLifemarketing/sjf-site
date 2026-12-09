// Only used for the static GitHub Pages copy: serves the original file from the subfolder (no image server there).
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (/^https?:/.test(src)) return src
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${src}?w=${width}`
}
