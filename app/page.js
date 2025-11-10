export default function Home() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      color: 'white',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <h1>PDF Viewer</h1>
      <div style={{ marginTop: '2rem' }}>
        {[5, 6, 7, 8, 9].map(page => (
          <div key={page} style={{ margin: '0.5rem' }}>
            <a
              href={`/page${page}`}
              style={{
                color: '#4a9eff',
                textDecoration: 'none',
                fontSize: '1.2rem'
              }}
            >
              View Page {page}
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}
