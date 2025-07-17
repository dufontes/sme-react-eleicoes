import { Mail, MailCheck, MailWarningIcon } from 'lucide-react'
import { Button } from './ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog'
import { Input } from './ui/input'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from './ui/form'
import { formatCpf } from '@/lib/format'
import { validateCpf } from '@/lib/validations'
import { Alert, AlertDescription, AlertTitle } from './ui/alert'
import { useState } from 'react'

const formSchema = z.object({
  cpf: z
    .string()
    .refine((cpf: string) => validateCpf(cpf), 'Digite um CPF válido.'),
  dt: z.string().date('Digite uma data de nascimento válida.'),
})

const SendCodeByEmail = () => {
  const [message, setMessage] = useState<string>()
  const [error, setError] = useState<string>()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      cpf: '',
      dt: '',
    },
  })

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    fetch(import.meta.env.VITE_API_BASE_URL + '/cmu/email/protocolo?nascimento_dt=' + values.dt + '&cpf=' + values.cpf)
      .then((result) => result.json())
      .then((result) => {
        if (result.error) {
          setMessage(undefined)
          setError(result.error)
        } else {
          setError(undefined)
          setMessage(result.message)
        }
      })
      .catch((error) => {
        setMessage(undefined)
        setError(error || 'Erro ao consultar protocolo.')
      })
  }

  const resetFormAndMessages = () => {
    setError(undefined)
    setMessage(undefined)
    form.reset()
  }

  return (
    <Dialog onOpenChange={resetFormAndMessages}>
      <DialogTrigger asChild>
        <Button variant={'secondary'}>
          <Mail />
          Receber nº de protocolo por e-mail
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Receber nº de protocolo por e-mail</DialogTitle>
          <DialogDescription>
            Preencha corretamente os campos abaixo com os dados da criança e
            receba o número de protocolo de inscrição no e-mail cadastrado.
          </DialogDescription>

          {(error != undefined || message != undefined) && (
            <Alert variant={error != undefined ? "destructive" : "success"}>
              {error != undefined ? <MailWarningIcon /> : <MailCheck />}
              <AlertTitle>{error != undefined ? 'E-mail não enviado' : 'E-mail enviado'}</AlertTitle>
              <AlertDescription>{error}{message}</AlertDescription>
            </Alert>
          )}

          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="mt-4 space-y-4"
            >
              <FormField
                control={form.control}
                name="cpf"
                render={({ field }) => (
                  <FormItem className="grid grid-cols-3">
                    <FormLabel>CPF da criança</FormLabel>
                    <FormControl className="col-span-2">
                      <Input
                        placeholder="000.000.000-00"
                        {...field}
                        onChange={(e) => {
                          const { value } = e.target
                          field.onChange(formatCpf(value))
                        }}
                      />
                    </FormControl>
                    <FormMessage className="col-start-2 col-span-2" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="dt"
                render={({ field }) => (
                  <FormItem className="grid grid-cols-3">
                    <FormLabel>Data nasc.</FormLabel>
                    <FormControl className="col-span-2">
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage className="col-start-2 col-span-2" />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-2">
                <DialogClose asChild>
                  <Button type="button" variant="secondary">
                    Cancelar
                  </Button>
                </DialogClose>
                <Button className="bg-sky-700" type="submit">
                  <Mail />
                  Enviar
                </Button>
              </div>
            </form>
          </Form>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}

export default SendCodeByEmail
