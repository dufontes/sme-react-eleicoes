import { Button } from './ui/button'
import { Alert, AlertDescription, AlertTitle } from './ui/alert'
import { Search, X } from 'lucide-react'
import { Suspense } from 'react'
import { ResultListSkeleton } from './ResultListSkeleton'
import { PhaseType, SearchType, UnitType } from '@/types'
import { ResultContent } from './ResultContent'
import { useFases, useUnidades } from '@/hooks/useApiQueries'
import { format, subDays } from 'date-fns'

type ResultProps = {
  onClose: () => void
} & SearchType

export const Result = ({ code, cpf, unit, phase, onClose }: ResultProps) => {
  const { data: units } = useUnidades()
  const { data: phases } = useFases()

  const unitTitle = units.find((i: UnitType) => i.id.toString() === unit)?.name
  const phaseTitle = phases.find((i: PhaseType) => i.id.toString() === phase)?.name

  const dt = format(subDays(new Date(), 4), 'dd/MM/yyyy')
  return (
    <div className="space-y-4 mx-auto">
      <p className="font-light text-center ">
        Lista de acordo com a lista de espera de vagas nas creches das unidades escolares de educação infantil.
        <small>(informação atualizada em {dt})</small>
      </p>

      <Alert className="bg-muted">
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
          <Button variant={'outline'} onClick={onClose}>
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

      <div className="grid grid-cols-1 mt-4">
        <Button onClick={onClose} variant={'outline'}>
          <X /> Fechar / Voltar
        </Button>
      </div>
    </div>
  )
}
