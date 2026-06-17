import type { Metadata } from 'next'
import '../styles/globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: {
    default: 'Ahmed Sunesara — Interior Designer',
    template: '%s | Ahmed Sunesara',
  },
  description: 'Premium interior design and architectural 3D visualization. Transforming architectural concepts into functional, modern, and luxury interior spaces.',
  keywords: ['interior design', 'architectural visualization', 'residential interior', 'commercial interior', 'Mumbai interior designer'],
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
