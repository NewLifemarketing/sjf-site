import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    // 90 is used for the full-width hero photo so it stays as sharp as the original site
    qualities: [75, 90],
  },
}

export default nextConfig
