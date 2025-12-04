import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'COSMOS - 为你的创意世界带来秩序',
  description: 'COSMOS创意平台',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className="bg-[#0a0a0a] text-white antialiased">{children}</body>
    </html>
  )
}

