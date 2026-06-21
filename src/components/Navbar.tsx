import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const { pathname } = useLocation()

  const link = (to: string, label: string) => (
    <Link to={to} style={{
      fontSize: '14px',
      fontWeight: 500,
      color: pathname === to ? 'var(--color-primary)' : 'var(--color-text-muted)',
      borderBottom: pathname === to ? '2px solid var(--color-primary)' : '2px solid transparent',
      paddingBottom: '2px',
      transition: 'color 0.2s',
    }}>{label}</Link>
  )

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: 'rgba(9,9,15,0.92)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--color-border)',
    }}>
      <div style={{
        maxWidth: '1140px', margin: '0 auto', padding: '0 24px',
        display: 'flex', alignItems: 'center', gap: '32px', height: '60px',
      }}>
        <Link to="/" style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 800, color: 'var(--color-text)', letterSpacing: '-0.02em' }}>
          Study<span style={{ color: 'var(--color-primary)' }}>AI</span>
        </Link>
        <div style={{ display: 'flex', gap: '24px', marginLeft: '16px' }}>
          {link('/', 'Home')}
          {link('/universities', 'Universities')}
        </div>
      </div>
    </nav>
  )
}
