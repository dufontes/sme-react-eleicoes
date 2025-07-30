import { Button } from './ui/button'
import { Card, CardHeader, CardDescription, CardContent } from './ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { ExternalLink } from 'lucide-react'
import { Suspense, useState } from 'react'
import SendCodeByEmail from './SendCodeByEmail'
import { FormSearchByCode } from './FormSearchByCode'
import { FormSearchByUnit } from './FormSearchByUnit'
import { Result } from './Result'
import { format, subDays } from 'date-fns'
import { FormSearchByUnitSkeleton } from './FormSearchByUnitSkeleton'

export const Home = () => {
  const [showResult, setShowResult] = useState(false)
  const [code, setCode] = useState('')
  const [phase, setPhase] = useState('')
  const [unit, setUnit] = useState('')
  const [cpf, setCpf] = useState('')

  const dt = format(subDays(new Date(), 4), 'dd/MM/yyyy')

  if (showResult) {
    return (
      <Result
        unit={unit}
        phase={phase}
        code={code}
        cpf={cpf}
        onClose={() => setShowResult(false)}
      />
    )
  }

  return (
    <section>
      <div className="space-y-8">
        <h2 className="mb-4 text-2xl md:text-3xl tracking-tight font-extrabold text-center">
          Inscrição infantil: fila de espera
        </h2>
        <p className="mb-8 font-light text-center sm:text-xl">
          Consulte a fila de espera por atendimento da unidade escolar.{' '}
          <small>
            (informação atualizada em {dt})
          </small>
        </p>
        <Tabs defaultValue="consulta-por-protocolo" className="w-full">
          <TabsList className="grid w-full h-auto grid-cols-2 p-4 ">
            <TabsTrigger
              className="py-8 text-lg leading-5 whitespace-normal data-[state=active]:text-accent data-[state=active]:bg-muted-foreground text-muted-foreground"
              value="consulta-por-protocolo"
            >
              Consultar por protocolo
            </TabsTrigger>
            
            <TabsTrigger
              className="py-8 text-lg leading-5 whitespace-normal data-[state=active]:text-accent data-[state=active]:bg-muted-foreground text-muted-foreground"
              value="consulta-por-unidade"
            >
              Consultar por setor e fase de ensino
            </TabsTrigger>
            
          </TabsList>
          <TabsContent value="consulta-por-protocolo">
            <Card>
              <CardHeader>
                <CardDescription>
                  Insira o nº do protocolo de inscricão e CPF da criança para
                  obter a lista de espera por ordem de classificação, conforme
                  escola/setor e fase de atendimento.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FormSearchByCode handleSubmit={(values) => [
                  setShowResult(true),
                  setCpf(values.cpf),
                  setCode(values.code),
                  setUnit(''),
                  setPhase('')
                ]} />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="consulta-por-unidade">
            <Card>
              <CardHeader>
                <CardDescription>
                  Selecione a escola/setor e fase de ensino para obter a lista
                  de espera por ordem de classificação.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Suspense fallback={<FormSearchByUnitSkeleton />}>
                  <FormSearchByUnit handleSubmit={(values) => [
                    setShowResult(true),
                    setCpf(''),
                    setCode(''),
                    setUnit(values.unit),
                    setPhase(values.phase)
                  ]} />
                </Suspense>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2 mt-4">
          <SendCodeByEmail />

          <Button asChild variant={'secondary'}>
            <a
              href="https://portal.sme-mogidascruzes.sp.gov.br/conteudo/inscricoes-abertas"
              target="_blank"
            >
              <ExternalLink />
              Fazer nova inscrição
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
