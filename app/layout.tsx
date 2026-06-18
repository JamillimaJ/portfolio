import type { Metadata } from 'next'
import { Space_Grotesk, IBM_Plex_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/ThemeProvider'
import CursorDot from '@/components/CursorDot'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Jamil Hasan Rahul - AI Engineer',
  description:
    'AI Engineer building production systems - voice agents, RAG pipelines & agentic LLM workflows. Based in Dhaka, Bangladesh.',
  keywords: ['AI Engineer', 'RAG', 'LLM', 'Voice AI', 'FastAPI', 'Python', 'Dhaka'],
  authors: [{ name: 'Jamil Hasan Rahul', url: 'https://jamillimaj.github.io/Portfolio' }],
  openGraph: {
    title: 'Jamil Hasan Rahul - AI Engineer',
    description:
      'AI Engineer building production systems - voice agents, RAG pipelines & agentic LLM workflows.',
    url: 'https://jamillimaj.github.io/Portfolio',
    siteName: 'JHR Portfolio',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${ibmPlexMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        {/* Anti-FOUC: apply stored theme before React hydration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var s=localStorage.getItem('theme');var r=document.documentElement;if(s==='light'){r.classList.remove('dark')}else{r.classList.add('dark')}}catch(e){}`,
          }}
        />
      </head>
      <body className="font-sans bg-bg text-ink grain" suppressHydrationWarning>
        <ThemeProvider>
          {children}
          <CursorDot />
        </ThemeProvider>
      </body>
    </html>
  )
}
