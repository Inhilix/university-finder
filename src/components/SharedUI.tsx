// LoadingSpinner
export function LoadingSpinner() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', padding: '60px 0', color: 'var(--color-text-muted)' }}>
      <div style={{
        width: '40px', height: '40px',
        border: '3px solid var(--color-border)',
        borderTopColor: 'var(--color-primary)',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite',
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <span style={{ fontSize: '14px' }}>Loading universities…</span>
    </div>
  )
}

// ErrorMessage
interface ErrorMessageProps { message: string; onRetry?: () => void }
export function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div style={{
      textAlign: 'center', padding: '60px 0',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px',
    }}>
      <div style={{ fontSize: '40px' }}>⚠️</div>
      <p style={{ color: 'var(--color-danger)', fontSize: '15px' }}>{message}</p>
      {onRetry && (
        <button onClick={onRetry} style={{
          background: 'var(--color-primary)', color: '#fff',
          border: 'none', borderRadius: 'var(--radius-md)',
          padding: '10px 20px', fontSize: '14px', fontWeight: 600, cursor: 'pointer',
        }}>Retry</button>
      )}
    </div>
  )
}

// EmptyState
interface EmptyStateProps { onClear?: () => void }
export function EmptyState({ onClear }: EmptyStateProps) {
  return (
    <div style={{ textAlign: 'center', padding: '60px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
      <div style={{ fontSize: '40px' }}>🔍</div>
      <p style={{ color: 'var(--color-text-muted)', fontSize: '15px' }}>No universities match your filters.</p>
      {onClear && (
        <button onClick={onClear} style={{
          background: 'transparent', color: 'var(--color-primary)',
          border: '1px solid var(--color-primary)',
          borderRadius: 'var(--radius-md)',
          padding: '10px 20px', fontSize: '14px', fontWeight: 600, cursor: 'pointer',
        }}>Clear filters</button>
      )}
    </div>
  )
}
