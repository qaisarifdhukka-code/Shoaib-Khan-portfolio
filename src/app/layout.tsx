import type { Metadata } from 'next'
import '../styles/globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: {
    default: 'Shoaib Khan — 3D Visualization Consultant',
    template: '%s | Shoaib Khan',
  },
  description: 'Premium architectural 3D visualization and rendering services. Transforming architectural concepts into photorealistic experiences for developers, architects, and interior designers worldwide.',
  keywords: ['3D architectural visualization', 'architectural rendering', 'interior visualization', '3ds Max', 'V-Ray rendering', 'visualization consultant'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
