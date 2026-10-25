import type { NextConfig } from 'next'

// `STATIC_EXPORT=1` zgradi čisto statično mapo `out/` za ročno nalaganje (drag and drop) na Netlify.
// Brez optimizacije slik, ker je ta del strežniškega izvajalnega okolja.
const statično = process.env.STATIC_EXPORT === '1'

const nextConfig: NextConfig = {
  ...(statično ? { output: 'export' as const, trailingSlash: true, distDir: '.next-export' } : {}),
  images: { formats: ['image/avif', 'image/webp'], unoptimized: statično },
  // Razvojni znak Next.js gre desno, ker je levo spodaj preklopnik različic.
  devIndicators: { position: 'bottom-right' },
}

export default nextConfig
