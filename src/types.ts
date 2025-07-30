export type ResultItemType = {
  code: string
  date: Date
  initials: string
  tutorInitials: string
  status: string
  registered?: boolean
  order: number
}

export type ProtocolType = {
  code: string
  date: Date
  name: string
  intention: string
  period: string
  unit: string
  parents: string
  sector: string
  phase: string
  rejected: RejectedUnitType[]
}

export type RejectedUnitType = {
  date: Date
  unit: string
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

export type ApiPhaseType = {
  id: number
  nome: string
  ano: string
  inicio_dt: string
  fim_dt: string
}

export type ApiUnitType = {
  id: number
  nome: string
  denominacao: string
  setor: string
  bairro: string
}