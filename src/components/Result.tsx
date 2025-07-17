import { Button } from './ui/button'
import { Alert, AlertDescription, AlertTitle } from './ui/alert'
import { Search, X } from 'lucide-react'
import { Suspense, use } from 'react'
import { ResultListSkeleton } from './ResultListSkeleton'
import { PhaseType, SearchType, UnitType } from '@/types'
import { ResultContent } from './ResultContent'
import { fetchData } from '@/api'

type ResultProps = {
  onClose: () => void
} & SearchType

export const Result = ({ code, cpf, unit, phase, onClose }: ResultProps) => {
  const units: UnitType[] = use(fetchData('/unidades'))
  const phases: PhaseType[] = use(fetchData('/fases'))

  const unitTitle = units.find(i => i.id.toString() === unit)?.name
  const phaseTitle = phases.find(i => i.id.toString() === phase)?.name

  return (
    <div className="space-y-4 py-4 px-2 md:px-4 mx-auto max-w-screen-md">
      <p className="font-light text-center text-zinc-500">
        Lista de acordo com a{' '}
        <Button variant="link" size="link" asChild>
          <a
            href="https://portal.sme-mogidascruzes.sp.gov.br/storage/pages/cmu/lei_8137_2024-lista-de-espera.pdf"
            target="_blank"
          >
            Lei Municipal nº 8.137, de 29 de julho de 2024
          </a>
        </Button>{' '}
        que dispõe sobre a divulgação de lista de espera de vagas nas creches
        das unidades escolares de educação infantil.
      </p>

      <Alert className="bg-zinc-200">
        <Search className="h-4 w-4" />
        <AlertTitle>RESULTADO DA PESQUISA</AlertTitle>
        <AlertDescription>
          <div className="leading">
            {!!code && (
              <p>
                Protocolo: <strong>{code}</strong>
              </p>
            )}
            {!!cpf && (
              <p>
                CPF: <strong>{cpf}</strong>
              </p>
            )}
            {!!unit && (
              <p>
                Escola/setor: <strong>{unitTitle}</strong>
              </p>
            )}
            {!!phase && (
              <p>
                Fase de ensino: <strong>{phaseTitle}</strong>
              </p>
            )}
          </div>
          <Button variant={'secondary'} onClick={onClose}>
            <X />
            Fechar
          </Button>
        </AlertDescription>
      </Alert>

      <Suspense fallback={<ResultListSkeleton />}>
        <ResultContent
          code={code}
          cpf={cpf}
          unit={unit}
          phase={phase}
        />
      </Suspense>

      <p className="font-light text-center text-zinc-500 italic">
        *Com matricula em outra unidade escolar ou em atendimento parcial.
      </p>
      <div className="grid grid-cols-1 mt-4">
        <Button onClick={onClose} variant={'secondary'}>
          <X /> Fechar / Voltar
        </Button>
      </div>
    </div>
  )
}
