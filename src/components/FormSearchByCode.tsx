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
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Search } from 'lucide-react'
import { validateCpf } from '@/lib/validations'

const formSchema = z.object({
  cpf: z
    .string()
    .refine((cpf: string) => validateCpf(cpf), 'Digite um CPF válido.'),
  code: z
    .string()
    .nonempty('Campo obrigatório')
    .min(3, 'Digite pelo menos 3 dígitos.'),
})

interface FormSearchByCodeProps {
  handleSubmit: (values:z.infer<typeof formSchema>) => void
}
export const FormSearchByCode = ({ handleSubmit }:FormSearchByCodeProps) => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      cpf: '',
      code: '',
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values)
    handleSubmit(values)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="code"
          render={({ field }) => (
            <FormItem className="grid grid-cols-3">
              <FormLabel>Protocolo</FormLabel>
              <FormControl className="col-span-2">
                <Input {...field} />
              </FormControl>
              <FormMessage className="col-start-2 col-span-2" />
            </FormItem>
          )}
        />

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

        <Button className="bg-sky-700" variant={'default'} type="submit">
          <Search /> Pesquisar
        </Button>
      </form>
    </Form>
  )
}
