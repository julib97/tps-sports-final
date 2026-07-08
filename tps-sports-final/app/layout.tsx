import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TPS SPORTS - Premium Technical Apparel',
  description: 'Engineered for movement. Built to perform. Designed for adventure.',
  openGraph: {
    title: 'TPS SPORTS',
    description: 'Premium technical apparel engineered for performance',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <head>
        <meta name="theme-color" content="#0A0A0A" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-tps-black text-tps-white">
        {children}
      </body>
    </html>
  )
}
