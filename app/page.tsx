export default function Page() {
  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #0ea5e9 0%, #22c55e 100%)',
      color: '#0b1220',
      padding: '2rem'
    }}>
      <div style={{
        background: 'white',
        borderRadius: 16,
        padding: '2rem',
        maxWidth: 720,
        width: '100%',
        boxShadow: '0 10px 30px rgba(0,0,0,0.15)'
      }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>RAS Pre Syllabus</h1>
        <p style={{ marginBottom: '1.25rem', color: '#334155' }}>
          Click the button below to download the latest Rajasthan Administrative Service (RAS) Prelims syllabus as a PDF.
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a
            href="/api/syllabus"
            style={{
              background: '#0ea5e9',
              color: 'white',
              padding: '0.75rem 1.25rem',
              borderRadius: 12,
              textDecoration: 'none',
              fontWeight: 600
            }}
          >
            Download PDF
          </a>
          <a
            href="https://rpsc.rajasthan.gov.in/"
            target="_blank"
            rel="noreferrer"
            style={{
              background: '#f1f5f9',
              color: '#0b1220',
              padding: '0.75rem 1.25rem',
              borderRadius: 12,
              textDecoration: 'none',
              fontWeight: 600
            }}
          >
            Visit RPSC Website
          </a>
        </div>
        <p style={{ marginTop: '1rem', fontSize: 12, color: '#64748b' }}>
          If the download fails, try again later. The file is fetched from official/public sources.
        </p>
      </div>
    </main>
  );
}
