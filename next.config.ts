import type { NextConfig } from 'next'

// GITHUB_PAGES=1 builds the static site that GitHub Pages serves at www.samanthajoefitness.com (see .github/workflows/pages.yml).
// Set PAGES_BASE_PATH (e.g. /sjf-site) only for a copy served from a sub-path.
const pages = process.env.GITHUB_PAGES === '1'
const basePath = pages ? (process.env.PAGES_BASE_PATH ?? '') : ''

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: {
    // 90 is used for the full-width hero photo so it stays as sharp as the original site
    qualities: [75, 90],
    ...(pages ? { loader: 'custom' as const, loaderFile: './src/lib/image-loader.ts' } : {}),
  },
  ...(pages ? { output: 'export' as const, basePath, trailingSlash: true } : {}),
}

export default nextConfig
