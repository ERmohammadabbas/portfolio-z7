import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Mohd Abbas | Full Stack Developer',
  description: 'Portfolio of Mohd Abbas, a full stack developer building scalable web applications and APIs.',
  generator: 'v0.dev',
}

export const viewport: Viewport = {
  themeColor: '#0f172a',
  userScalable: false,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}
