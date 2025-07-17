import { Button } from './ui/button'
import { Card, CardHeader, CardDescription, CardContent } from './ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { ExternalLink } from 'lucide-react'
import { useState } from 'react'
import SendCodeByEmail from './SendCodeByEmail'
import { FormSearchByCode } from './FormSearchByCode'
import { FormSearchByUnit } from './FormSearchByUnit'
import { Result } from './Result'

export const Home = () => {
  const [showResult, setShowResult] = useState(false)
  const [code, setCode] = useState('')
  const [phase, setPhase] = useState('')
  const [unit, setUnit] = useState('')
  const [cpf, setCpf] = useState('')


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
    <section className="bg-white">
      <div className="space-y-8 py-4 px-2 md:px-4 mx-auto max-w-screen-md">
        <h2 className="mb-4 text-2xl md:text-3xl tracking-tight font-extrabold text-center text-primary">
          Inscrição infantil: fila de espera
        </h2>
        <p className="mb-8 font-light text-center text-gray-500 sm:text-xl">
          Consulte a fila de espera por atendimento da unidade escolar. (A lista
          é atualizada mensalmente, conforme prevê a{' '}
          <Button variant="link" size="link" asChild>
            <a
              href="https://portal.sme-mogidascruzes.sp.gov.br/storage/pages/cmu/lei_8137_2024-lista-de-espera.pdf"
              target="_blank"
            >
              Lei Municipal nº 8.137, de 29 de julho de 2024
            </a>
          </Button>
          )
        </p>
        <Tabs defaultValue="consulta" className="w-full">
          <TabsList className="grid w-full h-auto grid-cols-2">
            <TabsTrigger
              className="py-8 text-lg leading-5 whitespace-normal data-[state=active]:text-sky-200 data-[state=active]:bg-sky-700 text-slate-500 "
              value="consulta"
            >
              Consultar por protocolo
            </TabsTrigger>
            <TabsTrigger
              className="py-8 text-lg leading-5 whitespace-normal data-[state=active]:text-sky-200 data-[state=active]:bg-sky-700 text-slate-500 "
              value="recuperar"
            >
              Consultar por setor e fase de ensino
            </TabsTrigger>
          </TabsList>
          <TabsContent value="consulta">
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
                ]}/>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="recuperar">
            <Card>
              <CardHeader>
                <CardDescription>
                  Selecione a escola/setor e fase de ensino para obter a lista
                  de espera por ordem de classificação.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FormSearchByUnit handleSubmit={(values) => [
                  setShowResult(true),
                  setCpf(''),
                  setCode(''),
                  setUnit(values.unit),
                  setPhase(values.phase)
                ]}/> 
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2 mt-4">
          <SendCodeByEmail />

          <Button asChild variant={'secondary'}>
            <a
              href="https://portal.sme-mogidascruzes.sp.gov.br"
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
