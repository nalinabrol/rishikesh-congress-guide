'use client'

import { useEffect, useRef, useState } from 'react'

export default function PDFViewer({ pageNumber }) {
  const canvasRef = useRef(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let pdfDoc = null

    async function loadPDF() {
      try {
        const pdfjsLib = await import('pdfjs-dist')
        pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`

        const loadingTask = pdfjsLib.getDocument('/document.pdf')
        pdfDoc = await loadingTask.promise

        const page = await pdfDoc.getPage(pageNumber)
        const viewport = page.getViewport({ scale: 1.5 })

        const canvas = canvasRef.current
        const context = canvas.getContext('2d')
        canvas.height = viewport.height
        canvas.width = viewport.width

        const renderContext = {
          canvasContext: context,
          viewport: viewport
        }

        await page.render(renderContext).promise
        setLoading(false)
      } catch (err) {
        setError(err.message)
        setLoading(false)
      }
    }

    loadPDF()

    return () => {
      if (pdfDoc) {
        pdfDoc.destroy()
      }
    }
  }, [pageNumber])

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      padding: '2rem',
      backgroundColor: '#1a1a1a'
    }}>
      <div style={{
        marginBottom: '1rem',
        color: 'white',
        fontFamily: 'system-ui, -apple-system, sans-serif'
      }}>
        <a href="/" style={{ color: '#4a9eff', textDecoration: 'none', marginRight: '2rem' }}>
          &larr; Back to Index
        </a>
        <span>Page {pageNumber}</span>
      </div>

      {loading && <p style={{ color: 'white' }}>Loading PDF...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      <canvas
        ref={canvasRef}
        style={{
          maxWidth: '100%',
          height: 'auto',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)'
        }}
      />
    </div>
  )
}
