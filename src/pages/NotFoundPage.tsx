import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div style={{ textAlign: 'center', padding: '100px 24px' }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '80px', fontWeight: 800, color: 'var(--color-border)', lineHeight: 1 }}>404</div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', marginBottom: '12px', marginTop: '16px' }}>Page not found</h1>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: '32px' }}>The page you're looking for doesn't exist.</p>
      <Link to="/" style={{ background: 'var(--color-primary)', color: '#fff', padding: '12px 24px', borderRadius: 'var(--radius-md)', fontWeight: 600, fontSize: '15px' }}>← Home</Link>
    </div>
  )
}
