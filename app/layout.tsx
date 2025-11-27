import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
// 1. Import the provider we just discussed
import { ThemeProvider } from '@/components/theme-provider'

// Defining fonts with CSS variables so Tailwind can use them
const geistSans = Geist({ 
  variable: "--font-geist-sans",
  subsets: ["latin"] 
});

const geistMono = Geist_Mono({ 
  variable: "--font-geist-mono",
  subsets: ["latin"] 
});

export const metadata: Metadata = {
  title: 'Veenoth M - Full Stack Developer',
  description: 'Portfolio of Veenoth M, a final-year CSE graduate and full-stack developer',
  viewport: 'width=device-width, initial-scale=1',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    /* 2. suppressHydrationWarning is REQUIRED for next-themes 
      It prevents the "Text content does not match server-rendered HTML" error 
      that happens when the theme toggles.
    */
    <html lang="en" suppressHydrationWarning>
      <body 
        // 3. Added the font variables here so Tailwind picks them up
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-[#050511] text-slate-200`}
      >
        {/* 4. Wrapped the application */}
        <ThemeProvider
          attribute="class"
          defaultTheme="dark" // I set this to 'dark' since your design is dark-themed
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}