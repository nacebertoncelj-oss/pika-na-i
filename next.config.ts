import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: { formats: ['image/avif', 'image/webp'] },
  // Razvojni znak Next.js gre desno, ker je levo spodaj preklopnik različic.
  devIndicators: { position: 'bottom-right' },
}

export default nextConfig
