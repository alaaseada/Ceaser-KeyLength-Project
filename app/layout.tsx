import type { Metadata } from 'next'
import { Geist, Geist_Mono, Inter } from 'next/font/google'
import './globals.css'
import { cn } from '@/lib/utils'
import { Toaster } from '@/components/ui/sonner'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Ceaser Key Length Project',
  description: "Generated for Master's Network and Information Security Course",
}

// The root layout component that wraps the entire application and provides a consistent structure and styling across all pages
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={cn('font-sans', inter.variable)}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* The main content container for the application */}
        {children}
        {/* Toaster for displaying notifications */}
        <Toaster richColors position="top-center" />
        {/* Footer */}
        <footer className="w-full border-t bg-muted/50 text-center text-sm text-muted-foreground">
          <div className="container mx-auto py-4">
            <p>
              &copy; {new Date().getFullYear()} NIS 1404709. Alaa Mohamed Abou
              Seada 1404-03-168.
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
