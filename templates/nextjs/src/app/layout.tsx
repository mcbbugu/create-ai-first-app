import './globals.css'

export const metadata = {
  title: 'AI-First App',
  description: '使用 AI-First 编码规范构建',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}

