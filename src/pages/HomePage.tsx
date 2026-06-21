// HomePage.tsx
import { Link } from 'react-router-dom'

export function HomePage() {
  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '80px 24px', textAlign: 'center' }}>
      <div style={{ fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-primary)', marginBottom: '16px' }}>
        University Explorer
      </div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,5vw,3.2rem)', fontWeight: 800, lineHeight: 1.15, marginBottom: '24px' }}>
        Find your perfect university match
      </h1>
      <p style={{ fontSize: '17px', color: 'var(--color-text-muted)', lineHeight: 1.7, marginBottom: '40px' }}>
        Browse 15+ universities across 9 countries. Filter by program, tuition, and country to find where your profile fits best.
      </p>
      <Link to="/universities" style={{
        display: 'inline-flex', alignItems: 'center', gap: '8px',
        background: 'var(--color-primary)', color: '#fff', fontWeight: 600,
        fontSize: '16px', padding: '14px 32px', borderRadius: 'var(--radius-md)',
        transition: 'background 0.2s',
      }}>
        Browse Universities →
      </Link>
    </div>
  )
}
