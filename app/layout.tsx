import './globals.css'

export const metadata = {
  title: '>Output',
  description: 'Output er studentavisen ved Institutt for Informatikk ved UiO',
}

export const revalidate = 10;


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="no">
      <body>{children}</body>
    </html>
  )
}
