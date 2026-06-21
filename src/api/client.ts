import axios from 'axios'
import type { University, FilterState } from '../types'

const api = axios.create({
  baseURL: 'http://localhost:4000',
  timeout: 8000,
})

export async function getUniversities(filters: FilterState): Promise<University[]> {
  const { data } = await api.get<University[]>('/universities')

  return data.filter(u => {
    if (filters.country && filters.country !== 'all' && u.country !== filters.country) return false
    if (filters.program && filters.program !== 'all' && !u.programs.includes(filters.program)) return false
    if (filters.maxTuition !== null && u.tuitionUsdPerYear > filters.maxTuition) return false
    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase()
      if (!u.name.toLowerCase().includes(q) && !u.city.toLowerCase().includes(q)) return false
    }
    return true
  })
}

export async function getUniversityById(id: string): Promise<University> {
  const { data } = await api.get<University[]>(`/universities?id=${id}`)
  const uni = data[0]
  if (!uni) throw new Error('University not found')
  return uni
}
