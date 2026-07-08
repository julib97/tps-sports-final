'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

interface LogoProps {
  variant?: 'full' | 'text' | 'icon'
  size?: 'sm' | 'md' | 'lg'
  animated?: boolean
}

export const LogoBrand = ({
  variant = 'text',
  size = 'md',
  animated = false,
}: LogoProps) => {
  // Tamaños en píxeles (ancho x altura)
  const sizes = {
    sm: { width: 80, height: 16 },
    md: { width: 120, height: 24 },
    lg: { width: 160, height: 32 },
  }

  const { width, height } = sizes[size]

  // Logo en texto simple (opción alternativa si no usa imagen)
  const TextLogo = () => (
    <div className="flex items-center gap-1">
      <span className="font-black text-tps-white" style={{ fontSize: `${height * 0.8}px` }}>
        TPS
      </span>
      <span className="font-black text-tps-gray" style={{ fontSize: `${height * 0.8}px` }}>
        SPORTS
      </span>
    </div>
  )

  // Logo con imagen
  const ImageLogo = () => (
    <div style={{ width, height, position: 'relative' }}>
      <Image
        src="/logo-tps-sports.png"
        alt="TPS SPORTS"
        width={width}
        height={height}
        priority
        style={{ objectFit: 'contain', width: '100%', height: '100%' }}
      />
    </div>
  )

  const logoContent = variant === 'full' ? <ImageLogo /> : <TextLogo />

  if (animated) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        whileHover={{ scale: 1.05 }}
      >
        {logoContent}
      </motion.div>
    )
  }

  return logoContent
}

/**
 * USO:
 *
 * // En Navigation:
 * <LogoBrand variant="full" size="md" />
 *
 * // En Hero section:
 * <LogoBrand variant="text" size="lg" animated={true} />
 *
 * // En Footer:
 * <LogoBrand variant="text" size="sm" />
 *
 * PROPS:
 * - variant: 'full' (imagen) | 'text' (TPS SPORTS)
 * - size: 'sm' (80px) | 'md' (120px) | 'lg' (160px)
 * - animated: true/false - Aplica animación al montar
 */
