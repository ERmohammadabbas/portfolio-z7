import type { Metadata } from 'next'
import './globals.css'
import 'lenis/dist/lenis.css'
import { SmoothScroll } from '@/components/smooth-scroll'

export const metadata: Metadata = {
  title: 'Mohd Abbas | Full-Stack Software Engineer',
  description:
    'Portfolio of Mohd Abbas, a full-stack software engineer building web applications, backend APIs, integrations, and AI-enabled products with Python, Django, and React.',
  generator: 'Next.js',
  keywords: ['Mohd Abbas', 'Full-Stack Developer', 'Python', 'Django', 'React', 'REST APIs'],
  openGraph: {
    title: 'Mohd Abbas | Full-Stack Software Engineer',
    description: 'Building dependable web products, backend services, and AI-enabled applications.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#101210] text-[#f4f6f1] antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  )
}
