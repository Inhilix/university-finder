import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import type { University } from '../types'
import { getUniversityById } from '../api/client'
import { LoadingSpinner, ErrorMessage } from '../components/SharedUI'

export default function UniversityDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [uni, setUni]       = useState<University | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    setError(null)
    getUniversityById(id)
      .then(data => { setUni(data); setLoading(false) })
      .catch(err => { setError(err.message || 'Not found'); setLoading(false) })
  }, [id])

  const fmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

  return (
    <div style={{ maxWidth: '760px', margin: '0 auto', padding: '40px 24px' }}>
      <Link to="/universities" style={{ fontSize: '14px', color: 'var(--color-text-muted)', display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '32px' }}>
        ← Back to Universities
      </Link>

      {loading && <LoadingSpinner />}
      {error   && <ErrorMessage message={error} />}
      {uni && (
        <div>
          <div style={{ fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-primary)', marginBottom: '8px' }}>
            {uni.city}, {uni.country}
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem,4vw,2.4rem)', fontWeight: 800, marginBottom: '16px' }}>{uni.name}</h1>
          <p style={{ fontSize: '16px', color: 'var(--color-text-muted)', lineHeight: 1.7, marginBottom: '32px' }}>{uni.description}</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '16px', marginBottom: '32px' }}>
            {[
              { label: 'World Ranking', value: uni.ranking ? `#${uni.ranking}` : 'Unranked' },
              { label: 'Tuition / Year', value: fmt.format(uni.tuitionUsdPerYear) },
              { label: 'Acceptance Rate', value: `${Math.round(uni.acceptanceRate * 100)}%` },
              { label: 'Min. GPA', value: `${uni.minGpa} / 4.0` },
              { label: 'Min. IELTS', value: uni.minIeltsScore },
            ].map(stat => (
              <div key={stat.label} style={{
                background: 'var(--color-bg-card)', border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-md)', padding: '16px',
              }}>
                <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-muted)', marginBottom: '6px' }}>{stat.label}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 700 }}>{stat.value}</div>
              </div>
            ))}
          </div>

          <div>
            <div style={{ fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-muted)', marginBottom: '12px' }}>Available Programs</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {uni.programs.map(p => (
                <span key={p} style={{ background: 'rgba(91,79,232,0.12)', color: 'var(--color-primary)', border: '1px solid rgba(91,79,232,0.3)', borderRadius: 'var(--radius-full)', padding: '6px 14px', fontSize: '13px', fontWeight: 600 }}>{p}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
