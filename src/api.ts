// Note: the way you would do data fetching depends on
// the framework that you use together with Suspense.
// Normally, the caching logic would be inside a framework.

import { format } from "date-fns"
import { PhaseType, ResultItemType, UnitType } from "./types"

const cache = new Map()

interface UnitAndPhaseParams {
  unit: string
  phase: string
}

interface CodeAndCpfParams {
  code: string
  cpf: string
}

interface DateAndCpfParams {
  date: Date
  cpf: string
}

export function fetchData(url: string, params?: any) {
  const name = url + JSON.stringify(params)
  if (!cache.has(name)) {
    cache.set(name, getData(url, params))
  }
  return cache.get(name)
}

async function getData(url: string, params?: any) {
  if (url.startsWith('/fila')) {
    return params.code != '' ? await getResultByCode(params) : await getResultByUnitAndPhase(params)
  } else if (url.match('/email')) {
    return await sendEmailWithCode(params)
  } else if (url.match('/unidades')) {
    return await getUnits()
  } else if (url.startsWith('/fases')) {
    return await getPhases()
  } else {
    throw Error('Not implemented')
  }
}

async function getPhases() {
  return fetch(import.meta.env.VITE_API_BASE_URL + '/cmu/fases')
    .then((result) => result.json())
    .then((result) => result.data.map((i: any) => ({
      id: i.id,
      name: i.nome,
      description: `Nascidos de ${format(i.inicio_dt, "dd/MM/yyyy")} até ${format(i.fim_dt, "dd/MM/yyyy")}`,
    } as PhaseType)))
}

async function getUnits() {
  return fetch(import.meta.env.VITE_API_BASE_URL + '/cmu/unidades')
    .then((result) => result.json())
    .then((result) => result.data.map((i: any) => ({
      id: i.id,
      name: (`${i.denominacao} ${i.nome}` || '').trim(),
      sector: `${i.setor} - ${i.bairro}` || '',
    } as UnitType)))
}

async function getResultByUnitAndPhase(params: UnitAndPhaseParams) {
  return fetch(import.meta.env.VITE_API_BASE_URL + '/cmu/fila/unidade/' + params.unit + '/fase/' + params.phase)
    .then((result) => result.json())
    .then((result) => result.data.map((i: any) => ({
      code: i.id,
      order: i.ordem,
      date: i.cadastro_dt,
      initials: i.iniciais,
      tutorInitials: i.iniciais_mae_ou_pai,
      status: i.sta_transparencia,
    } as ResultItemType)))
}

async function getResultByCode(params: CodeAndCpfParams) {
  return fetch(import.meta.env.VITE_API_BASE_URL + '/cmu/fila/protocolo/' + params.code + '?cpf=' + params.cpf)
    .then((result) => result.json())
    .then((result) => result.data.map((i: any) => ({
      code: i.id,
      order: i.ordem,
      date: i.cadastro_dt,
      initials: i.iniciais,
      tutorInitials: i.iniciais_mae_ou_pai,
      status: i.sta_transparencia,
    } as ResultItemType)))
}

async function sendEmailWithCode(params: DateAndCpfParams) {
  return fetch(import.meta.env.VITE_API_BASE_URL + '/cmu/email/protocolo?nascimento_dt' + params.date + '?cpf=' + params.cpf)
    .then((result) => result.json())
    .then((result) => result.data)
}
