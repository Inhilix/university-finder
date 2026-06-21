import { useState, useEffect, useCallback } from 'react'
import type { University, FilterState } from '../types'
import { getUniversities } from '../api/client'

export function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])
  return debounced
}

interface UseUniversitiesResult {
  data: University[]
  loading: boolean
  error: string | null
  refetch: () => void
}

export function useUniversities(filters: FilterState): UseUniversitiesResult {
  const [data, setData]       = useState<University[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState<string | null>(null)
  const [tick, setTick]       = useState(0)

  const debouncedSearch = useDebounce(filters.searchQuery, 300)

  const activeFilters = { ...filters, searchQuery: debouncedSearch }

  const refetch = useCallback(() => setTick(t => t + 1), [])

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    getUniversities(activeFilters)
      .then(res => { if (!cancelled) { setData(res); setLoading(false) } })
      .catch(err => {
        if (!cancelled) {
          setError(err.message || 'Failed to load universities')
          setLoading(false)
        }
      })

    return () => { cancelled = true }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeFilters.country, activeFilters.program, activeFilters.maxTuition, debouncedSearch, tick])

  return { data, loading, error, refetch }
}
