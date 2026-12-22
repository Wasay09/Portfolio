import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata = {
  title: 'Wasayuddin Syed — Software Engineering Portfolio',
  description:
    'Software Engineering (Co-op) student at the University of Guelph specializing in Cybersecurity. Featured work: Cura (real-time ER triage platform), FocusIn (AI study blocker), Treasure Runner, and Job Vacancies Data Project.',
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="font-sans bg-paper text-ink antialiased selection:bg-forest-soft selection:text-forest-dark">
        {children}
      </body>
    </html>
  )
}
