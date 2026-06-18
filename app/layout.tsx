import type { Metadata } from 'next'
import { Inter, Fira_Code } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
});

const firaCode = Fira_Code({ 
  subsets: ["latin"],
  variable: '--font-fira-code'
});

export const metadata: Metadata = {
  title: 'Udaya Kiran | AI Product & Full-Stack',
  description: 'Computer Science student focused on AI product management, full-stack development, and applied machine learning projects.',
  keywords: ['AI Product Management', 'Full Stack Developer', 'Machine Learning', 'React', 'Node.js', 'Python', 'AI', 'Data Science'],
  authors: [{ name: 'Udaya Kiran' }],
  openGraph: {
    title: 'Udaya Kiran | AI Product & Full-Stack',
    description: 'Computer Science student focused on AI product management, full-stack development, and applied machine learning projects.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${firaCode.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
