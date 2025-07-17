export type ResultItemType = {
  code: string
  date: Date
  initials: string
  tutorInitials: string
  status: string
  registered?: boolean
  order: number
}

export type UnitType = {
  id: number
  name: string
  sector: string
}

export type PhaseType = {
  id: number
  name: string
  description: string
}

export type SearchType = {
  code?: string
  cpf?: string
  unit?: string
  phase?: string
}