import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Amiri, Amiri_Quran, Aref_Ruqaa, IBM_Plex_Sans_Arabic, Tajawal } from 'next/font/google'
import './globals.css'

const amiri = Amiri({
  subsets: ['arabic'],
  weight: ['400', '700'],
  variable: '--font-amiri',
})

const amiriQuran = Amiri_Quran({
  subsets: ['arabic'],
  weight: '400',
  variable: '--font-amiri-quran',
})

const plex = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-plex',
})

const tajawal = Tajawal({
  subsets: ['arabic'],
  weight: ['700', '800'],
  variable: '--font-tajawal',
})

const arefRuqaa = Aref_Ruqaa({
  subsets: ['arabic'],
  weight: ['400', '700'],
  variable: '--font-aref-ruqaa',
})

export const metadata: Metadata = {
  title: 'أسوتنا | سراج السيرة النبوية',
  description:
    'أسوتنا منصة تفاعلية تقدّم السيرة النبوية بأسلوب معاصر مستندة إلى كتاب الرحيق المختوم: مراحل السيرة وفصول الكتاب، القصص والعبر، خرائط الأماكن وطريق الهجرة، والطب النبوي.',
  generator: 'v0.app',
  applicationName: 'أسوتنا',
  icons: {
    icon: [
      { url: '/brand/icon-tile.svg', type: 'image/svg+xml', media: '(prefers-color-scheme: light)' },
      { url: '/brand/icon-tile-dark.svg', type: 'image/svg+xml', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
  },
}

export const viewport: Viewport = {
  themeColor: '#0f4c3a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${amiri.variable} ${amiriQuran.variable} ${plex.variable} ${tajawal.variable} ${arefRuqaa.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
