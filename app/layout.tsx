import './globals.css'

export const metadata = {
  title: 'Sneii Starter',
  description: 'Next.js + Sanity starter scaffolded by create-sneii',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
