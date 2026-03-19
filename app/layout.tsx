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
  title: 'Udaya Kiran | Software Engineer',
  description: 'Software Engineer specializing in AI/ML, Full-Stack Development, and Security Systems. Building innovative solutions with React, Node.js, Python, and Machine Learning.',
  keywords: ['Software Engineer', 'Full Stack Developer', 'Machine Learning', 'React', 'Node.js', 'Python', 'AI', 'Security'],
  authors: [{ name: 'Udaya Kiran' }],
  openGraph: {
    title: 'Udaya Kiran | Software Engineer',
    description: 'Software Engineer specializing in AI/ML, Full-Stack Development, and Security Systems.',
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
