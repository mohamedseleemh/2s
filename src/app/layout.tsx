import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { ToastContainer } from '@/components/ui/Toast'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Sendreen Beauty - كيكة مميزة فاخرة',
  description: 'اكتشف أجمل وألذ كيكة مميزة من Sendreen Beauty. كيكة فاخرة مصنوعة بأجود المكونات الطبيعية وبحب وعناية فائقة.',
  keywords: 'كيكة, حلويات, Sendreen Beauty, كيك فاخر, حلويات مميزة, كيكة طبيعية',
  authors: [{ name: 'Sendreen Beauty' }],
  creator: 'Sendreen Beauty',
  publisher: 'Sendreen Beauty',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://sendreen-beauty.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Sendreen Beauty - كيكة مميزة فاخرة',
    description: 'اكتشف أجمل وألذ كيكة مميزة من Sendreen Beauty. كيكة فاخرة مصنوعة بأجود المكونات الطبيعية.',
    url: 'https://sendreen-beauty.com',
    siteName: 'Sendreen Beauty',
    images: [
      {
        url: '/images/cake-hero.jpg',
        width: 1200,
        height: 630,
        alt: 'كيكة Sendreen Beauty المميزة',
      },
    ],
    locale: 'ar_SA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sendreen Beauty - كيكة مميزة فاخرة',
    description: 'اكتشف أجمل وألذ كيكة مميزة من Sendreen Beauty.',
    images: ['/images/cake-hero.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <ToastContainer />
        </ThemeProvider>
      </body>
    </html>
  )
}