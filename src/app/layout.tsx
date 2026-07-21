import './globals.css'
import { QueryProvider } from './providers/query-provider'
import { Header } from '@/widgets/header'

export default function RootLayout({
                                     children,
                                   }: {
  children: React.ReactNode
}) {
  return (
      <html lang="fa" dir="rtl">
      <body>
      <QueryProvider>
        <Header />
        {children}
      </QueryProvider>
      </body>
      </html>
  )
}