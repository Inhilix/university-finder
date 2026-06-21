export interface University {
  id: string
  name: string
  country: string
  city: string
  ranking: number | null
  tuitionUsdPerYear: number
  acceptanceRate: number
  programs: string[]
  minGpa: number
  minIeltsScore: number
  imageUrl: string
  description: string
}

export interface FilterState {
  country: string
  program: string
  maxTuition: number | null
  searchQuery: string
}
