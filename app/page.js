export default function Home() {
  const pages = [
    { url: '/local-attractions', title: 'Local Attractions of Rishikesh' },
    { url: '/spiritual-sites', title: 'Religious & Spiritual Sites' },
    { url: '/adventure-activities', title: 'Adventure Activities' },
    { url: '/restaurants-and-cafes', title: 'Restaurants & Cafes' },
    { url: '/activities-and-sightseeing', title: 'Activities & Sightseeing' }
  ]

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      color: 'white',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: '2rem'
    }}>
      <h1>AIIMS & PSA Rishikesh Congress 2025</h1>
      <h2 style={{ fontSize: '1.2rem', fontWeight: 'normal', marginTop: '0.5rem' }}>
        Visitor Guide
      </h2>
      <div style={{ marginTop: '2rem', maxWidth: '600px' }}>
        {pages.map(({ url, title }) => (
          <div key={url} style={{ margin: '1rem 0' }}>
            <a
              href={url}
              style={{
                color: '#4a9eff',
                textDecoration: 'none',
                fontSize: '1.2rem',
                display: 'block',
                padding: '0.75rem',
                backgroundColor: 'rgba(74, 158, 255, 0.1)',
                borderRadius: '8px',
                transition: 'background-color 0.2s'
              }}
            >
              {title}
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}
