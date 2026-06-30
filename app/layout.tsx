import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Gateway Dashboard',
  description: 'Claims & Tasks health dashboard',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-white">{children}</body>
    </html>
  )
}
