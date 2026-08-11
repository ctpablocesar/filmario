import { QueryProvider } from '@/providers/query-provider'
import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter'
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair'
})

export const metadata: Metadata = {
  title: 'Filmario — El muro de películas de tus amigos',
  description:
    'Registra los gustos de tus amigos en películas: responde el cuestionario y descubre el muro de recomendaciones.',
  generator: 'v0.app'
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#1a1712'
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${playfair.variable} bg-background`}
      suppressHydrationWarning={true}
    >
      <head>
        <link rel="icon" href="/logo.ico" />
      </head>
      <body className="font-sans antialiased">
        <QueryProvider>{children}</QueryProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
