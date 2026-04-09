import type { Metadata } from 'next'
import { Outfit, DM_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { CartProvider } from '@/contexts/cart-context'
import { SiteChrome } from '@/components/site-chrome'
import { Toaster } from '@/components/ui/sonner'

const outfit = Outfit({ 
  subsets: ["latin"],
  variable: '--font-outfit',
  display: 'swap',
});

const dmSans = DM_Sans({ 
  subsets: ["latin"],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'InforSolar | Energia Solar Off-Grid e On-Grid',
  description: 'Kits de energia solar residencial e comercial. Economize até 95% na conta de luz com painéis solares de alta eficiência. Instalação profissional e garantia estendida.',
  keywords: 'energia solar, painéis solares, kit solar, economia energia, sustentabilidade',
  icons: {
    icon: [{ url: '/avatars/logo.jpg', type: 'image/jpeg' }],
    apple: '/avatars/logo.jpg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${outfit.variable} ${dmSans.variable} font-sans antialiased bg-[var(--color-bg)] text-[var(--color-text)]`}>
        <CartProvider>
          <SiteChrome>{children}</SiteChrome>
          <Toaster position="top-right" />
        </CartProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
