import type { NextConfig } from 'next'

// GITHUB_PAGES=1 builds a static copy for review at newlifemarketing.github.io/sjf-site (see .github/workflows/pages.yml).
// Normal builds (local, Vercel) are unchanged.
const pages = process.env.GITHUB_PAGES === '1'
const basePath = pages ? '/sjf-site' : ''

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
