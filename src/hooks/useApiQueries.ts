import { ApiPhaseType, ApiUnitType, PhaseType, ProtocolType, ResultItemType, SearchType, UnitType } from '@/types';
import { useSuspenseQuery } from '@tanstack/react-query';
import { format, parseISO } from 'date-fns';


const fetchUnidades = async () => {
    return fetch(import.meta.env.VITE_API_BASE_URL + '/cmu/unidades', { headers: { 'Accept': 'application/json' } })
        .then(response => {
            if (!response.ok) {
                if (response.status === 404) {
                    throw new Error('Recurso não encontrado (404)')
                } else {
                    throw new Error(`HTTP error! status: ${response.status}`)
                }
            }
            return response.json()
        })
        .then(response => response.data.map((i: ApiUnitType) => ({
            id: i.id,
            name: (`${i.denominacao} ${i.nome}` || '').trim(),
            sector: `${i.setor} - ${i.bairro}` || '',
        } as UnitType)))
}

const fetchFases = async () => {
    return fetch(import.meta.env.VITE_API_BASE_URL + '/cmu/fases', { headers: { 'Accept': 'application/json' } })
        .then(response => {
            if (!response.ok) {
                if (response.status === 404) {
                    throw new Error('Recurso não encontrado (404)')
                } else {
                    throw new Error(`HTTP error! status: ${response.status}`)
                }
            }
            return response.json()
        })
        .then(response => response.data.map((i: ApiPhaseType) => ({
            id: i.id,
            name: i.nome,
            description: `Nascidos de ${format(i.inicio_dt, "dd/MM/yyyy")} até ${format(i.fim_dt, "dd/MM/yyyy")}`,
        } as PhaseType)))
}


type UnitAndPhaseParams = {
    unit: string
    phase: string
}

type CodeAndCpfParams = {
    code: string
    cpf: string
}

const fetchResultByUnitAndPhase = async (params: UnitAndPhaseParams) => {
    return fetch(import.meta.env.VITE_API_BASE_URL + '/cmu/fila/unidade/' + params.unit + '/fase/' + params.phase, { headers: { 'Accept': 'application/json' } })
        .then(response => {
            if (!response.ok) {
                if (response.status === 422) {
                    return null
                } else if (response.status === 404) {
                    throw new Error('Recurso não encontrado (404)')
                } else {
                    throw new Error(`HTTP error! status: ${response.status}`)
                }
            }
            return response.json()
        })
        .then((result) => result != null ? result.data.map((i: any) => ({
            code: i.id,
            order: i.ordem,
            date: i.cadastro_dt,
            initials: i.iniciais,
            tutorInitials: i.iniciais_mae_ou_pai,
            status: i.sta_transparencia,
        } as ResultItemType)) : null)
}

const fetchResultByCode = async (params: CodeAndCpfParams) => {
    return fetch(import.meta.env.VITE_API_BASE_URL + '/cmu/fila/protocolo/' + params.code + '?cpf=' + params.cpf, { headers: { 'Accept': 'application/json' } })
        .then(response => {
            if (!response.ok) {
                if (response.status === 422) {
                    return null
                } else if (response.status === 404) {
                    throw new Error('Recurso não encontrado (404)')
                } else {
                    throw new Error(`HTTP error! status: ${response.status}`)
                }
            }
            return response.json()
        })
        .then((result) => result != null ? result.data.map((i: any) => ({
            code: i.id,
            order: i.ordem,
            date: i.cadastro_dt,
            initials: i.iniciais,
            tutorInitials: i.iniciais_mae_ou_pai,
            status: i.sta_transparencia,
        } as ResultItemType)) : null)
}

const fetchProtocolByCode = async (params: CodeAndCpfParams) => {
    return fetch(import.meta.env.VITE_API_BASE_URL + '/cmu/protocolo/' + params.code + '?cpf=' + params.cpf, { headers: { 'Accept': 'application/json' } })
        .then(response => {
            if (!response.ok) {
                if (response.status === 422) {
                    return null
                } else if (response.status === 404) {
                    throw new Error('Recurso não encontrado (404)')
                } else {
                    throw new Error(`HTTP error! status: ${response.status}`)
                }
            }
            return response.json()
        })
        .then((result) => result != null ? ({
            code: result.data.id,
            name: result.data.nome,
            parents: result.data.responsaveis,
            date: result.data.cadastro_dt,
            intention: result.data.intencao,
            period: result.data.periodo,
            unit: result.data.unidade,
            sector: result.data.setor,
            phase: result.data.fase,
            rejected: result.data.rejeitadas.map((i: any) => ({
                date: parseISO(i.inicio_dt), unit: i.unidade
            })),
        } as ProtocolType) : null)
}

export const useUnidades = () =>
    useSuspenseQuery({
        queryKey: ['unidades'],
        queryFn: fetchUnidades,
    })

export const useFases = () =>
    useSuspenseQuery({
        queryKey: ['fases'],
        queryFn: fetchFases,
    })

export const useResultado = (params: SearchType) =>
    (params.code != '' && params.cpf != '') ? useSuspenseQuery({
        queryKey: ['resultado', params.code, params.cpf],
        queryFn: () => fetchResultByCode({
            code: params.code || '',
            cpf: params.cpf || ''
        }),
    }) : useSuspenseQuery({
        queryKey: ['resultado', params.unit, params.phase],
        queryFn: () => fetchResultByUnitAndPhase({
            unit: params.unit || '',
            phase: params.phase || ''
        }),
    })

export const useProtocolo = (params: SearchType) =>
    (params.code != '' && params.cpf != '') ? useSuspenseQuery({
        queryKey: ['protocolo', params.code, params.cpf],
        queryFn: () => fetchProtocolByCode({
            code: params.code || '',
            cpf: params.cpf || ''
        }),
    }) : { data: null }
