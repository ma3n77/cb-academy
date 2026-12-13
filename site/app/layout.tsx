import type { Metadata } from 'next'
import { Bebas_Neue, Inter, Newsreader, Tajawal } from 'next/font/google'
import './globals.css'

const bebas = Bebas_Neue({ weight: '400', subsets: ['latin'], variable: '--font-bebas', display: 'swap' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const serif = Newsreader({ subsets: ['latin'], variable: '--font-serif', display: 'swap', style: ['italic', 'normal'] })
const arabic = Tajawal({
  weight: ['400', '500', '700', '800'],
  subsets: ['arabic'],
  variable: '--font-arabic',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Code Blue Academy — training for medical professionals',
  description:
    'The training arm of Code Blue Marketing Solutions. Practical courses for doctors — medical content creation, and AI-assisted presentations.',
  metadataBase: new URL('https://academy.codebluebusiness.com'),
  openGraph: {
    title: 'Code Blue Academy',
    description:
      'Practical courses for doctors: medical content creation, and AI-assisted presentations.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${bebas.variable} ${inter.variable} ${serif.variable} ${arabic.variable} font-sans`}>
        {children}
      </body>
    </html>
  )
}
