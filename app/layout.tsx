import './globals.css'

export const metadata = {
  title: 'Viralo — AI Growth Operating System for Creators',
  description: 'Create, edit, post, and grow faceless content channels automatically with AI.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
