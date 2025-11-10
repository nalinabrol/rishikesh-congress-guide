export const metadata = {
  title: 'PDF Viewer',
  description: 'View PDF pages',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, backgroundColor: '#1a1a1a' }}>
        {children}
      </body>
    </html>
  )
}
