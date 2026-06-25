import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { BottomNav } from '@/components/layout/BottomNav'
import { EmergencyBanner } from '@/components/layout/EmergencyBanner'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Encuéntrame Venezuela',
  description: 'Plataforma de emergencia para el terremoto de Venezuela 2026',
  manifest: '/manifest.json',
  appleWebApp: { capable: true, statusBarStyle: 'black-translucent', title: 'Encuéntrame' },
}

export const viewport: Viewport = {
  themeColor: '#dc2626',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-slate-900 text-white min-h-screen`}>
        <EmergencyBanner />
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 py-4 pb-20 md:pb-6">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  )
}
