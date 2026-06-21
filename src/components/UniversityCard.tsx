import { Link } from 'react-router-dom'
import type { University } from '../types'

const COUNTRY_FLAGS: Record<string, string> = {
  Finland: '🇫🇮', UK: '🇬🇧', Australia: '🇦🇺', Germany: '🇩🇪',
  Canada: '🇨🇦', Sweden: '🇸🇪', Lithuania: '🇱🇹', Netherlands: '🇳🇱', Switzerland: '🇨🇭',
}

interface Props { university: University }

export default function UniversityCard({ university: u }: Props) {
  const fmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
  return (
    <div style={{
      background: 'var(--color-bg-card)',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-lg)',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      transition: 'border-color 0.2s, box-shadow 0.2s',
    }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-primary)'
        ;(e.currentTarget as HTMLElement).style.boxShadow = '0 0 0 1px var(--color-primary)'
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-border)'
        ;(e.currentTarget as HTMLElement).style.boxShadow = 'none'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
        <div>
          <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>
            {COUNTRY_FLAGS[u.country] || '🌍'} {u.city}, {u.country}
          </div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '17px', fontWeight: 700, color: 'var(--color-text)', lineHeight: 1.3 }}>{u.name}</h3>
        </div>
        {u.ranking && (
          <div style={{ background: 'rgba(91,79,232,0.15)', color: 'var(--color-primary)', borderRadius: 'var(--radius-sm)', padding: '4px 10px', fontSize: '12px', fontWeight: 700, flexShrink: 0 }}>
            #{u.ranking}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <div>
          <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Tuition/yr</div>
          <div style={{ fontSize: '14px', fontWeight: 600 }}>{fmt.format(u.tuitionUsdPerYear)}</div>
        </div>
        <div>
          <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Acceptance</div>
          <div style={{ fontSize: '14px', fontWeight: 600 }}>{Math.round(u.acceptanceRate * 100)}%</div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
        {u.programs.slice(0, 3).map(p => (
          <span key={p} style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-full)', padding: '3px 10px', fontSize: '12px', color: 'var(--color-text-muted)' }}>{p}</span>
        ))}
      </div>

      <Link to={`/universities/${u.id}`} style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        background: 'var(--color-primary)', color: '#fff',
        border: 'none', borderRadius: 'var(--radius-md)',
        padding: '10px 16px', fontSize: '14px', fontWeight: 600, marginTop: '4px',
        transition: 'background 0.2s',
      }}>
        View details →
      </Link>
    </div>
  )
}
