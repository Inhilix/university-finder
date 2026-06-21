import { useState } from 'react'
import type { FilterState } from '../types'
import { useUniversities } from '../hooks/useUniversities'
import UniversityCard from '../components/UniversityCard'
import { LoadingSpinner, ErrorMessage, EmptyState } from '../components/SharedUI'

const COUNTRIES = ['all', 'Australia', 'Canada', 'Finland', 'Germany', 'Lithuania', 'Netherlands', 'Sweden', 'Switzerland', 'UK']
const PROGRAMS  = ['all', 'AI', 'Architecture', 'Business', 'Computer Science', 'Data Science', 'Design', 'Engineering', 'Law', 'Medicine']

const defaultFilters: FilterState = { country: 'all', program: 'all', maxTuition: null, searchQuery: '' }

const inputStyle = {
  background: 'var(--color-bg-card)',
  border: '1px solid var(--color-border)',
  borderRadius: 'var(--radius-md)',
  padding: '10px 14px',
  fontSize: '14px',
  color: 'var(--color-text)',
  outline: 'none',
  width: '100%',
}

export default function UniversitiesPage() {
  const [filters, setFilters] = useState<FilterState>(defaultFilters)
  const { data, loading, error, refetch } = useUniversities(filters)

  function set(partial: Partial<FilterState>) {
    setFilters(f => ({ ...f, ...partial }))
  }

  function clearFilters() {
    setFilters(defaultFilters)
  }

  return (
    <div style={{ maxWidth: '1140px', margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>Universities</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '15px' }}>
          {loading ? 'Loading…' : `${data.length} universities found`}
        </p>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '32px' }}>
        <input
          type="text"
          placeholder="Search by name or city…"
          value={filters.searchQuery}
          onChange={e => set({ searchQuery: e.target.value })}
          style={{ ...inputStyle, flex: '1 1 220px' }}
        />
        <select value={filters.country} onChange={e => set({ country: e.target.value })} style={{ ...inputStyle, flex: '0 1 160px', appearance: 'none' }}>
          {COUNTRIES.map(c => <option key={c} value={c}>{c === 'all' ? 'All Countries' : c}</option>)}
        </select>
        <select value={filters.program} onChange={e => set({ program: e.target.value })} style={{ ...inputStyle, flex: '0 1 180px', appearance: 'none' }}>
          {PROGRAMS.map(p => <option key={p} value={p}>{p === 'all' ? 'All Programs' : p}</option>)}
        </select>
        <select
          value={filters.maxTuition ?? 'all'}
          onChange={e => set({ maxTuition: e.target.value === 'all' ? null : Number(e.target.value) })}
          style={{ ...inputStyle, flex: '0 1 180px', appearance: 'none' }}
        >
          <option value="all">Any Tuition</option>
          <option value="5000">Under $5k/yr</option>
          <option value="15000">Under $15k/yr</option>
          <option value="25000">Under $25k/yr</option>
        </select>
      </div>

      {loading && <LoadingSpinner />}
      {error   && <ErrorMessage message={error} onRetry={refetch} />}
      {!loading && !error && data.length === 0 && <EmptyState onClear={clearFilters} />}
      {!loading && !error && data.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {data.map(u => <UniversityCard key={u.id} university={u} />)}
        </div>
      )}
    </div>
  )
}
