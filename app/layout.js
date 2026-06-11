import { Toaster } from 'sonner'
import './globals.css'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Library App',
    template: '%s | Library App',
  },
  description: 'Онлайн-бібліотека для керування книгами, замовленнями та користувачами.',
  keywords: ['бібліотека', 'книги', 'Next.js', 'MongoDB', 'Vercel'],
  authors: [{ name: 'Library App' }],
  openGraph: {
    type: 'website',
    locale: 'uk_UA',
    url: '/',
    siteName: 'Library App',
    title: 'Library App',
    description: 'Онлайн-бібліотека для керування книгами, замовленнями та користувачами.',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'Library App',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Library App',
    description: 'Онлайн-бібліотека для керування книгами, замовленнями та користувачами.',
    images: ['/og-image.svg'],
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="uk">
      <body>
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  )
}
