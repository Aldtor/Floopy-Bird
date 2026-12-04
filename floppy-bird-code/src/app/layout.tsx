import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/toaster'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://floppybird.app'),
  title: 'Flappy Bird — Skybound Adventure',
  description:
    'Tap to flap your wings, dodge tricky pipes, collect shiny golden coins, and unlock colorful bird skins! The ultimate offline-ready arcade flyer for Android.',
  keywords: [
    'flappy bird',
    'floppy bird',
    'android game',
    'pwa game',
    'mobile arcade game',
    'offline game',
    'retro flyer',
  ],
  authors: [{ name: 'Flappy Bird Team' }],
  applicationName: 'Flappy Bird',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Flappy Bird',
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: [
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/icon-192.png', sizes: '192x192' }],
  },
  openGraph: {
    title: 'Flappy Bird — Skybound Adventure',
    description: 'Tap to flap, collect coins and beat the high score. Play offline!',
    type: 'website',
    images: [{ url: '/banner.png', width: 1024, height: 500, alt: 'Flappy Bird Banner' }],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  themeColor: '#0284c7',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="canonical" href="https://floppybird.app" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
                var isNativeApp = window.location.protocol !== 'https:' || Boolean(window.Capacitor) || navigator.userAgent.indexOf('wv') !== -1;
                if (isNativeApp) {
                  navigator.serviceWorker.getRegistrations().then(function(regs) {
                    for (var r of regs) { r.unregister(); }
                  });
                  if ('caches' in window) {
                    caches.keys().then(function(names) {
                      for (var name of names) { caches.delete(name); }
                    });
                  }
                } else {
                  window.addEventListener('load', function() {
                    navigator.serviceWorker.register('/sw.js').catch(function() {});
                  });
                }
              }
            `,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-foreground min-h-screen`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  )
}
