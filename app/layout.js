export const metadata = {
  title: 'AIIMS & PSA Rishikesh Congress 2025 - Visitor Guide',
  description: 'Guide to attractions, spiritual sites, adventure activities, restaurants and sightseeing in Rishikesh for AIIMS & PSA Congress attendees',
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
